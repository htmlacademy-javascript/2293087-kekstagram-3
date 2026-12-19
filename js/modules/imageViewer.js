import { isEscapeKey, createElement } from './util.js';

const AVATAR_SIZE = 35;
const COMMENTS_PER_PORTION = 5;

const bigPicture = document.querySelector('.big-picture');
const bigPictureImg = bigPicture.querySelector('.big-picture__img img');
const likesCount = bigPicture.querySelector('.likes-count');
const commentShownCount = bigPicture.querySelector('.social__comment-shown-count');
const commentTotalCount = bigPicture.querySelector('.social__comment-total-count');
const socialComments = bigPicture.querySelector('.social__comments');
const socialCaption = bigPicture.querySelector('.social__caption');
const commentCountBlock = bigPicture.querySelector('.social__comment-count');
const commentsLoader = bigPicture.querySelector('.comments-loader');
const closeButton = bigPicture.querySelector('.big-picture__cancel');
const body = document.body;

const createCommentElement = ({ avatar, name, message }) => {
  const commentItem = createElement('li', 'social__comment');

  const img = createElement('img', 'social__picture');
  img.src = avatar;
  img.alt = name;
  img.width = AVATAR_SIZE;
  img.height = AVATAR_SIZE;

  const text = createElement('p', 'social__text');
  text.textContent = message;

  commentItem.append(img, text);
  return commentItem;
};

const renderNextComments = (comments) => {
  const shownCount = socialComments.children.length;
  const nextComments = comments.slice(shownCount, shownCount + COMMENTS_PER_PORTION);
  const fragment = document.createDocumentFragment();

  nextComments.forEach((comment) => {
    fragment.append(createCommentElement(comment));
  });

  socialComments.append(fragment);

  const updatedShownCount = socialComments.children.length;
  commentShownCount.textContent = updatedShownCount;

  if (updatedShownCount >= comments.length) {
    commentsLoader.classList.add('hidden');
  } else {
    commentsLoader.classList.remove('hidden');
  }
};

const openBigPicture = ({ url, likes, comments, description }) => {
  bigPicture.classList.remove('hidden');
  body.classList.add('modal-open');

  commentCountBlock.classList.remove('hidden');
  commentsLoader.classList.remove('hidden');

  bigPictureImg.src = url;
  bigPictureImg.alt = description;
  likesCount.textContent = likes;
  commentTotalCount.textContent = comments.length;
  socialCaption.textContent = description;

  socialComments.innerHTML = '';
  renderNextComments(comments);

  const onCommentsLoaderClick = () => {
    renderNextComments(comments);
  };

  const onDocumentKeydown = (evt) => {
    if (isEscapeKey(evt)) {
      evt.preventDefault();
      closeButton.click();
    }
  };

  const onCloseButtonClick = () => {
    bigPicture.classList.add('hidden');
    body.classList.remove('modal-open');
    document.removeEventListener('keydown', onDocumentKeydown);
    closeButton.removeEventListener('click', onCloseButtonClick);
    commentsLoader.removeEventListener('click', onCommentsLoaderClick);
  };

  document.addEventListener('keydown', onDocumentKeydown);
  closeButton.addEventListener('click', onCloseButtonClick);
  commentsLoader.addEventListener('click', onCommentsLoaderClick);
};

export { openBigPicture };

