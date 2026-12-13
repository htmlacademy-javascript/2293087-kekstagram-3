const pictures = document.querySelector('.pictures');
const templateFragment = document.querySelector('#picture')
  .content
  .querySelector('.picture');

const renderThumbnails = (newPictures) => {
  const picturesFragment = document.createDocumentFragment();

  newPictures.forEach(({ url, description, likes, comments }) => {
    const picturesElement = templateFragment.cloneNode(true);
    const pictureImg = picturesElement.querySelector('.picture__img');

    pictureImg.src = url;
    pictureImg.alt = description;
    picturesElement.querySelector('.picture__likes').textContent = likes;
    picturesElement.querySelector('.picture__comments').textContent = comments.length;

    picturesFragment.appendChild(picturesElement);
  });

  pictures.appendChild(picturesFragment);
};

export { renderThumbnails };


