import { getPhotos } from './modules/data.js';
import { renderThumbnails } from './thumbnail.js';

const photos = getPhotos();
renderThumbnails(photos);
