import { openBigPicture } from './modules/image-viewer.js';

const picturesContainer = document.querySelector('.pictures');

const setPicturesListener = (photos) => {
  picturesContainer.addEventListener('click', (evt) => {
    const thumbnail = evt.target.closest('.picture');

    if (!thumbnail) {
      return;
    }

    evt.preventDefault();

    const thumbnailId = Number(thumbnail.dataset.thumbnailId);

    const currentPhoto = photos.find((photo) => photo.id === thumbnailId);

    if (currentPhoto) {
      openBigPicture(currentPhoto);
    }
  });
};

export { setPicturesListener };
