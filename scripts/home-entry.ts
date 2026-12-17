import {browserPreferredLanguage} from '../localization';
import {legacyDestination} from '../shared/legacyLocation.mjs';

const {hash, search} = window.location;
const legacyPath = legacyDestination(hash, search);
window.location.replace(legacyPath || `/${browserPreferredLanguage('/')}/${search}${hash}`);
