import { isEscapeKey } from './util.js';
import { resetScale } from './scale.js';
import { resetEffects } from './effect.js';

const MAX_HASHTAG_COUNT = 5;
const VALID_SYMBOLS = /^#[a-zа-яё0-9]{1,19}$/i;
const MAX_COMMENT_LENGTH = 140;

const ErrorText = {
  INVALID_COUNT: `Превышено количество хэштегов (максимум ${MAX_HASHTAG_COUNT})`,
  NOT_UNIQUE: 'Хэштеги повторяются',
  INVALID_PATTERN: 'Введён невалидный хэштег',
  INVALID_COMMENT: `Длина комментария не может составлять больше ${MAX_COMMENT_LENGTH} символов`,
};

const uploadForm = document.querySelector('.img-upload__form');
const uploadInput = uploadForm.querySelector('.img-upload__input');
const uploadOverlay = uploadForm.querySelector('.img-upload__overlay');
const cancelButton = uploadForm.querySelector('.img-upload__cancel');
const hashtagInput = uploadForm.querySelector('.text__hashtags');
const commentInput = uploadForm.querySelector('.text__description');
const body = document.body;

const pristine = new Pristine(uploadForm, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextClass: 'img-upload__field-wrapper--error',
});

const isTextFieldFocused = () =>
  document.activeElement === hashtagInput || document.activeElement === commentInput;

const onDocumentKeydown = (evt) => {
  if (isEscapeKey(evt) && !isTextFieldFocused()) {
    evt.preventDefault();
    closeUploadModal();
  }
};

function openUploadModal() {
  uploadOverlay.classList.remove('hidden');
  body.classList.add('modal-open');
  document.addEventListener('keydown', onDocumentKeydown);
}

function closeUploadModal() {
  uploadOverlay.classList.add('hidden');
  body.classList.remove('modal-open');
  document.removeEventListener('keydown', onDocumentKeydown);

  uploadForm.reset();
  pristine.reset();
  resetScale();
  resetEffects();
}

const onUploadInputChange = () => {
  openUploadModal();
};

const onCancelButtonClick = () => {
  closeUploadModal();
};

const normalizeTags = (tagString) => tagString
  .trim()
  .split(' ')
  .filter(Boolean);

const hasValidTags = (value) => normalizeTags(value).every((tag) => VALID_SYMBOLS.test(tag));

const hasValidCount = (value) => normalizeTags(value).length <= MAX_HASHTAG_COUNT;

const hasUniqueTags = (value) => {
  const lowerCaseTags = normalizeTags(value).map((tag) => tag.toLowerCase());
  return lowerCaseTags.length === new Set(lowerCaseTags).size;
};

const hasValidComment = (value) => value.length <= MAX_COMMENT_LENGTH;

const onFormSubmit = (evt) => {
  const isValid = pristine.validate();
  if (!isValid) {
    evt.preventDefault();
  }
};

pristine.addValidator(hashtagInput, hasValidTags, ErrorText.INVALID_PATTERN);
pristine.addValidator(hashtagInput, hasValidCount, ErrorText.INVALID_COUNT);
pristine.addValidator(hashtagInput, hasUniqueTags, ErrorText.NOT_UNIQUE);
pristine.addValidator(commentInput, hasValidComment, ErrorText.INVALID_COMMENT);

uploadInput.addEventListener('change', onUploadInputChange);
cancelButton.addEventListener('click', onCancelButtonClick);
uploadForm.addEventListener('submit', onFormSubmit);


