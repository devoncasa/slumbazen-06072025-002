type Dictionary=Record<string,any>;
const dictionaries:Record<string,Dictionary>={};
const pending:Record<string,Promise<void>>={};
const loaders:Record<string,()=>Promise<{default:Dictionary}>>={'de':()=>import('./public/locales/de/translation.json'),'ja':()=>import('./public/locales/ja/translation.json'),'ko':()=>import('./public/locales/ko/translation.json'),'id':()=>import('./public/locales/id/translation.json'),'ms':()=>import('./public/locales/ms/translation.json'),'es':()=>import('./public/locales/es/translation.json'),'zh-hant':()=>import('./public/locales/zh-hant/translation.json'),lo:()=>import('./public/locales/lo/translation.json'),vi:()=>import('./public/locales/vi/translation.json'),nl:()=>import('./public/locales/nl/translation.json'),fr:()=>import('./public/locales/fr/translation.json'),en:()=>import('./public/locales/en/translation.json'),th:()=>import('./public/locales/th/translation.json'),zh:()=>import('./public/locales/zh/translation.json'),ar:()=>import('./public/locales/ar/translation.json'),hi:()=>import('./public/locales/hi/translation.json')};
function loadOne(lang:string){if(dictionaries[lang])return Promise.resolve();if(!pending[lang])pending[lang]=loaders[lang]().then(r=>{dictionaries[lang]=r.default}).catch(e=>{delete pending[lang];throw e});return pending[lang]}
export async function loadLocale(lang:string){await Promise.all([loadOne('en'),loadOne(loaders[lang]?lang:'th')]);}
export function localeDictionary(lang:string){return dictionaries[lang]||{};}

// Page copy travels with each added dictionary, outside the initial bundle.
export function registerDictionaryLocales<T>(target: Record<string,T>, section: string) {
  for (const lang of ['nl','fr','lo','vi','de','ja','ko','id','ms','es','zh-hant']) {
    Object.defineProperty(target, lang, {
      enumerable: true,
      get: () => localeDictionary(lang)._site?.[section],
    });
  }
}
