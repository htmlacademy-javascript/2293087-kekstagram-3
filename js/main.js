import { getPhotos } from './modules/data.js';
import { renderThumbnails } from './thumbnail.js';

renderThumbnails(getPhotos());
