(()=>{"use strict";
const LANGS={fa:"فارسی",en:"English",zh:"中文",hi:"हिन्दी",es:"Español",ru:"Русский",pt:"Português",ko:"한국어",fr:"Français",ja:"日本語",ar:"العربية"};
const $=s=>document.querySelector(s),select=$("#language-select");
const getPref=k=>{try{return localStorage.getItem(k)}catch{return null}};
const setPref=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
if(!select)return;
const DB="nu-library-local-v1",STORE_DOCS="documents",STORE_TRANS="translations";
let dbPromise;
function db(){if(!("indexedDB"in window))return Promise.resolve(null);if(!dbPromise)dbPromise=new Promise((resolve,reject)=>{const req=indexedDB.open(DB,1);req.onupgradeneeded=()=>{const d=req.result;if(!d.objectStoreNames.contains(STORE_DOCS))d.createObjectStore(STORE_DOCS,{keyPath:"key"});if(!d.objectStoreNames.contains(STORE_TRANS))d.createObjectStore(STORE_TRANS,{keyPath:"key"})};req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error)}).catch(()=>null);return dbPromise}
async function read(store,key){const d=await db();if(!d)return null;return new Promise(resolve=>{try{const r=d.transaction(store).objectStore(store).get(key);r.onsuccess=()=>resolve(r.result?.value??null);r.onerror=()=>resolve(null)}catch{resolve(null)}})}
async function write(store,key,value){const d=await db();if(!d)return;return new Promise(resolve=>{try{const tx=d.transaction(store,"readwrite");tx.objectStore(store).put({key,value,at:Date.now()});tx.oncomplete=()=>resolve();tx.onerror=()=>resolve()}catch{resolve()}})}
const nativeFetch=window.fetch.bind(window);
window.fetch=async(input,init)=>{const req=new Request(input,init),url=new URL(req.url);const eligible=req.method==="GET"&&!/translate\.googleapis\.com/.test(url.hostname)&&(/raw\.githubusercontent\.com$/.test(url.hostname)||url.origin===location.origin)&&!url.pathname.match(/\.(png|jpe?g|gif|webp|svg|woff2?|ttf|ico)$/i);if(!eligible)return nativeFetch(req);try{const response=await nativeFetch(req.clone());if(response.ok){const type=response.headers.get("content-type")||"";if(/text|json|javascript|xml/i.test(type)){const body=await response.clone().text();if(body.length<1800000)await write(STORE_DOCS,req.url,body)}}return response}catch(error){const body=await read(STORE_DOCS,req.url);if(body!==null){const type=url.pathname.endsWith(".json")?"application/json; charset=utf-8":"text/plain; charset=utf-8";return new Response(body,{status:200,headers:{"Content-Type":type,"X-NU-Offline":"1"}})}throw error}};
const sourceLanguage=document.documentElement.lang||"en";
let target=getPref("nu-library-locale")||getPref("nu-bulletins-locale")||select.value||sourceLanguage;
if(!LANGS[target])target="en";select.value=target;document.documentElement.lang=target;document.documentElement.dir=["fa","ar"].includes(target)?"rtl":"ltr";
let consent=getPref("nu-translation-consent")==="yes";
const originals=new WeakMap(),attrOriginals=new WeakMap(),tracked=new Set(),attrTracked=new Set();let pending=new Set(),running=false,observer;
function isSkipped(node){const p=node.parentElement;if(!p)return true;return !!p.closest('script,style,noscript,textarea,input,select,option,code,pre,svg,[data-no-translate],[translate="no"],.brand-mark,.brand-name,#nu-translation-consent')}
function collect(root=document.body){const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while((n=walker.nextNode())){if(isSkipped(n)||!n.nodeValue.trim()||n.nodeValue.trim().length<2)continue;if(n.parentElement.closest("[data-i18n]")&&document.documentElement.dataset.autoTranslate!=="yes")continue;if(!originals.has(n)){originals.set(n,n.nodeValue);tracked.add(n)}if(n.__nuTranslatedTarget!==target)pending.add(n)}const els=[...(root.querySelectorAll?root.querySelectorAll("*"):[])];if(root.nodeType===1)els.unshift(root);for(const el of els){if(el.matches?.("[data-no-translate],script,style,svg,select,input,textarea"))continue;for(const attr of ["placeholder","aria-label","title","alt","content"]){if(!el.hasAttribute(attr))continue;if(attr==="content"&&!(el.tagName==="META"&&el.name==="description"))continue;let map=attrOriginals.get(el);if(!map){map={};attrOriginals.set(el,map);attrTracked.add(el)}if(!(attr in map))map[attr]=el.getAttribute(attr);if(map[attr]?.trim().length>2&&el.getAttribute(attr)!==map[attr])continue;if(map[attr]?.trim().length>2)translateAttribute(el,attr,map[attr])}}}
async function translateText(text){const key=target+"|"+text;const cached=await read(STORE_TRANS,key);if(cached!==null)return cached;const endpoint="https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl="+encodeURIComponent(target)+"&dt=t&q="+encodeURIComponent(text);const response=await nativeFetch(endpoint);if(!response.ok)throw Error("Translation service unavailable");const data=await response.json();const result=(data[0]||[]).map(x=>x[0]||"").join("");if(result)await write(STORE_TRANS,key,result);return result||text}
async function translateAttribute(el,attr,original){if(!consent||!original||el.dataset["nuTranslated"+attr])return;try{const value=await translateText(original);if(value&&value!==original){el.setAttribute(attr,value);el.dataset["nuTranslated"+attr]="yes"}}catch{}}
async function drain(){if(running||!consent)return;running=true;try{while(pending.size){const batch=[...pending].slice(0,8);batch.forEach(n=>pending.delete(n));await Promise.all(batch.map(async node=>{if(!node.isConnected)return;const original=originals.get(node);if(!original||node.__nuTranslatedTarget===target)return;try{const value=await translateText(original);if(node.isConnected&&value){node.nodeValue=value;node.__nuTranslatedTarget=target}}catch{node.__nuTranslatedTarget="failed"}}))}}finally{running=false}}
function restore(){for(const node of tracked){if(node.isConnected&&originals.has(node)){node.nodeValue=originals.get(node);delete node.__nuTranslatedTarget}}for(const el of attrTracked){const map=attrOriginals.get(el);if(el.isConnected&&map)for(const [attr,value] of Object.entries(map)){el.setAttribute(attr,value);delete el.dataset["nuTranslated"+attr]}}pending.clear()}
function banner(){
if($("#nu-translation-consent"))return;
const copy={
fa:["ترجمهٔ خودکار","متن صفحه برای ترجمه به Google Translate فرستاده می‌شود و نتیجه روی همین دستگاه برای استفادهٔ آفلاین ذخیره می‌شود.","فعال‌سازی و ترجمه"],
en:["Automatic translation","Page text is sent to Google Translate. Translations are saved on this device for offline reuse.","Enable & translate"],
ar:["الترجمة التلقائية","يُرسل نص الصفحة إلى Google Translate وتُحفظ الترجمات على هذا الجهاز للاستخدام دون اتصال.","تفعيل وترجمة"],
fr:["Traduction automatique","Le texte de la page est envoyé à Google Traduction. Les traductions sont enregistrées sur cet appareil.","Activer et traduire"],
es:["Traducción automática","El texto de la página se envía a Google Translate y las traducciones se guardan en este dispositivo.","Activar y traducir"],
de:["Automatische Übersetzung","Seitentext wird an Google Translate gesendet und für die Offline-Nutzung auf diesem Gerät gespeichert.","Aktivieren und übersetzen"],
zh:["自动翻译","页面文本会发送至 Google 翻译，译文将保存在此设备上以供离线使用。","启用并翻译"],
hi:["स्वचालित अनुवाद","पृष्ठ का पाठ Google Translate को भेजा जाएगा और अनुवाद इस डिवाइस पर ऑफ़लाइन उपयोग के लिए सहेजे जाएंगे।","अनुवाद चालू करें"],
ru:["Автоматический перевод","Текст страницы отправляется в Google Переводчик; переводы сохраняются на этом устройстве для работы офлайн.","Включить перевод"],
pt:["Tradução automática","O texto da página é enviado ao Google Tradutor e as traduções ficam guardadas neste dispositivo.","Ativar e traduzir"],
ko:["자동 번역","페이지 텍스트가 Google 번역으로 전송되며 번역문은 오프라인 사용을 위해 이 기기에 저장됩니다.","번역 사용"],
ja:["自動翻訳","ページのテキストは Google 翻訳に送信され、翻訳はオフライン利用のためこの端末に保存されます。","有効にして翻訳"]
}[target]||["Automatic translation","Page text is sent to Google Translate and translations are stored on this device.","Enable & translate"];
const box=document.createElement("aside");box.id="nu-translation-consent";box.dataset.noTranslate="";
box.innerHTML="<p><strong>"+copy[0]+"</strong><small>"+copy[1]+"</small></p><button type=\"button\">"+copy[2]+"</button>";
box.querySelector("button").addEventListener("click",()=>{consent=true;setPref("nu-translation-consent","yes");box.remove();collect();drain()});
document.body.append(box)
}
function setLanguage(code){if(!LANGS[code])return;target=code;setPref("nu-library-locale",code);setPref("nu-bulletins-locale",code);document.documentElement.lang=code;document.documentElement.dir=["fa","ar"].includes(code)?"rtl":"ltr";restore();if(consent){collect(document.head);collect();drain()}else if(code!==sourceLanguage)banner()}
select.addEventListener("change",()=>setLanguage(select.value));
if(observer){observer.disconnect()}observer=new MutationObserver(records=>{for(const r of records){if(r.type==="childList")r.addedNodes.forEach(n=>{if(n.nodeType===1)collect(n);else if(n.nodeType===3){if(!isSkipped(n)&&n.nodeValue.trim().length>1){if(!originals.has(n)){originals.set(n,n.nodeValue);tracked.add(n)}pending.add(n)}}})}});observer.observe(document.body,{childList:true,subtree:true});
if(consent){collect(document.head);collect();drain()}else if(target!==sourceLanguage)banner();
window.NUTranslation={setLanguage,translate:()=>{consent=true;setPref("nu-translation-consent","yes");collect();return drain()},offlineReady:()=>db()};
})();