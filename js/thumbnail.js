import { openBigPicture } from './modules/imageViewer.js';

const pictures = document.querySelector('.pictures');
const templateFragment = document.querySelector('#picture')
  .content
  .querySelector('.picture');

const renderThumbnails = (newPictures) => {
  const picturesFragment = document.createDocumentFragment();

  newPictures.forEach(({ url, description, likes, comments }) => {
    const pictureElement = templateFragment.cloneNode(true);
    const pictureImg = pictureElement.querySelector('.picture__img');

    pictureImg.src = url;
    pictureImg.alt = description;
    pictureElement.querySelector('.picture__likes').textContent = likes;
    pictureElement.querySelector('.picture__comments').textContent = comments.length;

    pictureElement.addEventListener('click', (evt) => {
      evt.preventDefault();
      openBigPicture({ url, description, likes, comments });
    });

    picturesFragment.appendChild(pictureElement);
  });

  pictures.appendChild(picturesFragment);
};

export { renderThumbnails };

