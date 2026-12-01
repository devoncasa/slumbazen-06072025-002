import {browserPreferredLanguage} from '../localization';

const {hash, search} = window.location;
const legacyPath = /^#\/(zh-hant|th|en|zh|ar|hi|nl|fr|lo|vi|de|ja|ko|id|ms|es)(?:\/|$)/.test(hash);
window.location.replace(legacyPath ? hash.slice(1) : `/${browserPreferredLanguage('/')}/${search}${hash}`);
