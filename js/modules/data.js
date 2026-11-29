import { getRandomNumber, getRandomElements, createIdGenerator } from './util.js';

const PHOTO_COUNT = 25;
const LIKES_MIN = 15;
const LIKES_MAX = 200;
const AVATAR_MIN = 1;
const AVATAR_MAX = 6;
const COMMENT_COUNT = 30;
const MESSAGE_COUNT_MIN = 1;
const MESSAGE_COUNT_MAX = 2;
const NAMES = ['Мария', 'Олег', 'Ирина', 'Александр', 'Светлана', 'Сергей', 'Антон', 'Елизавета', 'Анна'];
const DESCRIPTION = ['Собаня', 'Котик играет', 'Готовлю что-то новенькое', 'Приятный вечер', 'Готовлюсь ко сну', 'Мои книги', 'Моя лучшая картина'];
const COMMENTS = [
  'Всё отлично!',
  'В целом всё неплохо. Но не всё.',
  'Когда вы делаете фотографию, хорошо бы убирать палец из кадра. В конце концов это просто непрофессионально.',
  'Моя бабушка случайно чихнула с фотоаппаратом в руках и у неё получилась фотография лучше.',
  'Я поскользнулся на банановой кожуре и уронил фотоаппарат на кота и у меня получилась фотография лучше.',
  'Лица у людей на фотке перекошены, как будто их избивают. Как можно было поймать такой неудачный момент?!'
];

const generateCommentId = createIdGenerator();

const createMessage = () => {
  const messageCount = getRandomNumber(MESSAGE_COUNT_MIN, MESSAGE_COUNT_MAX);
  const messages = new Set();
  while (messages.size < messageCount) {
    messages.add(getRandomElements(COMMENTS));
  }

  return Array.from(messages).join(' ');
};

const createComment = () => ({
  id: generateCommentId(),
  avatar: `img/avatar-${getRandomNumber(AVATAR_MIN, AVATAR_MAX)}.svg`,
  message: createMessage(),
  name: getRandomElements(NAMES),
});

const createPhoto = (index) => ({
  id: index,
  url: `photos/${index}.jpg`,
  description: getRandomElements(DESCRIPTION),
  likes: getRandomNumber(LIKES_MIN, LIKES_MAX),
  comments: Array.from(
    { length: getRandomNumber(0, COMMENT_COUNT) },
    createComment,
  ),
});

const getPhotos = () => Array.from(
  { length: PHOTO_COUNT },
  (_, photoIndex) => createPhoto(photoIndex + 1),
);

export { getPhotos };
