import { PropertyKeys } from '/js/cydran.mjs';

const DATA_SRLZ_LVL = 'cydran.logging.TodoRepo.level';
const TODOITEM_LOGRS = 'cydran.logging.todoitem.level';
const PERSONALIZED = 'todo.person';
export const EMPTY_STR = '';

export const PROPERTIES = {
  [PERSONALIZED]: EMPTY_STR,
  [PropertyKeys.CYDRAN_STRICT_ENABLED]: true,
  [PropertyKeys.CYDRAN_STRICT_STARTPHRASE]:
    "The first 90% of the code accounts for the first 90% of the development time. The remaining 10% of the code accounts for the other 90% of the development time. (Tom Cargill)",
  [`${PropertyKeys.CYDRAN_LOG_COLOR_PREFIX}.debug`]: '#00f900',
  [PropertyKeys.CYDRAN_LOG_LEVEL]: 'trace',
  [PropertyKeys.CYDRAN_LOG_LABEL]: 'ctdmvc',
  [PropertyKeys.CYDRAN_LOG_LABEL_VISIBLE]: false,
  [PropertyKeys.CYDRAN_LOG_PREAMBLE_ORDER]: 'level:name',
  [DATA_SRLZ_LVL]: 'trace',
  [TODOITEM_LOGRS]: 'trace'
};

