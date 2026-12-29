const SLIDER_DEFAULT = {
  MIN: 0,
  MAX: 100,
  START: 100,
  STEP: 1,
};

const PRECISION = {
  INTEGER: 0,
  FLOAT: 1,
};

const EFFECTS = {
  none: { style: 'none', min: 0, max: 100, step: 1, unit: '' },
  chrome: { style: 'grayscale', min: 0, max: 1, step: 0.1, unit: '' },
  sepia: { style: 'sepia', min: 0, max: 1, step: 0.1, unit: '' },
  marvin: { style: 'invert', min: 0, max: 100, step: 1, unit: '%' },
  phobos: { style: 'blur', min: 0, max: 3, step: 0.1, unit: 'px' },
  heat: { style: 'brightness', min: 1, max: 3, step: 0.1, unit: '' },
};

const uploadForm = document.querySelector('.img-upload__form');
const imagePreview = uploadForm.querySelector('.img-upload__preview img');
const effectsList = uploadForm.querySelector('.effects__list');
const sliderElement = uploadForm.querySelector('.effect-level__slider');
const sliderContainer = uploadForm.querySelector('.img-upload__effect-level');
const effectLevelInput = uploadForm.querySelector('.effect-level__value');

let chosenEffect = EFFECTS.none;

const isDefault = () => chosenEffect === EFFECTS.none;

const updateEffect = () => {
  const sliderValue = sliderElement.noUiSlider.get();

  if (isDefault()) {
    imagePreview.style.filter = 'none';
    effectLevelInput.value = '';
  } else {
    imagePreview.style.filter = `${chosenEffect.style}(${sliderValue}${chosenEffect.unit})`;
    effectLevelInput.value = sliderValue;
  }
};

noUiSlider.create(sliderElement, {
  range: {
    min: SLIDER_DEFAULT.MIN,
    max: SLIDER_DEFAULT.MAX,
  },
  start: SLIDER_DEFAULT.START,
  step: SLIDER_DEFAULT.STEP,
  connect: 'lower',
  format: {
    to: (value) => (Number.isInteger(value) ? value.toFixed(PRECISION.INTEGER) : value.toFixed(PRECISION.FLOAT)),
    from: (value) => parseFloat(value),
  },
});

sliderContainer.classList.add('hidden');
sliderElement.noUiSlider.on('update', updateEffect);

const onEffectsChange = (evt) => {
  if (!evt.target.classList.contains('effects__radio')) {
    return;
  }

  chosenEffect = EFFECTS[evt.target.value];

  if (isDefault()) {
    sliderContainer.classList.add('hidden');
  } else {
    sliderContainer.classList.remove('hidden');
    sliderElement.noUiSlider.updateOptions({
      range: {
        min: chosenEffect.min,
        max: chosenEffect.max,
      },
      start: chosenEffect.max,
      step: chosenEffect.step,
    });
  }

  updateEffect();
};

const resetEffects = () => {
  chosenEffect = EFFECTS.none;
  sliderContainer.classList.add('hidden');
  updateEffect();
};

effectsList.addEventListener('change', onEffectsChange);

export { resetEffects };
