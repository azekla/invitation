(function () {
  var phone = '77076586071';

  function normalize(text) {
    return (text || '').replace(/\s+/g, ' ').trim();
  }

  function getGuestCount(answer) {
    var value = answer.toLowerCase();
    if (value.indexOf('пар') !== -1 || value.indexOf('жұб') !== -1) return '2';
    if (value.indexOf('не приду') !== -1 || value.indexOf('келе алмай') !== -1) return '0';
    return '1';
  }

  function isAttending(answer) {
    return getGuestCount(answer) !== '0';
  }

  function getLanguage() {
    return window.location.pathname.indexOf('daniyarkarina') !== -1 ? 'kz' : 'ru';
  }

  function getFieldValue(form, type) {
    var fields = Array.prototype.slice.call(form.querySelectorAll('input, textarea, select'));

    if (type === 'name') {
      var nameField = fields.find(function (field) {
        var attr = ((field.name || '') + ' ' + (field.placeholder || '') + ' ' + (field.getAttribute('data-tilda-name') || '')).toLowerCase();
        return field.type !== 'hidden' && field.type !== 'radio' && field.type !== 'checkbox' && (attr.indexOf('name') !== -1 || attr.indexOf('имя') !== -1 || attr.indexOf('аты') !== -1);
      }) || fields.find(function (field) {
        return field.type !== 'hidden' && field.type !== 'radio' && field.type !== 'checkbox' && normalize(field.value);
      });

      return normalize(nameField && nameField.value);
    }

    var checked = fields.find(function (field) {
      return (field.type === 'radio' || field.type === 'checkbox') && field.checked;
    });

    return normalize(checked && checked.value);
  }

  function buildMessage(name, answer) {
    var lang = getLanguage();
    var guests = getGuestCount(answer);

    if (lang === 'kz') {
      return [
        'Сәлеметсіз бе! Тойға қатысу жауабы:',
        'Аты-жөні: ' + name,
        'Келеді: ' + (isAttending(answer) ? 'Иә' : 'Жоқ'),
        'Жауап: ' + answer,
        'Қонақ саны: ' + guests
      ].join('\n');
    }

    return [
      'Здравствуйте! Ответ по приглашению на свадьбу:',
      'Имя: ' + name,
      'Придет: ' + (isAttending(answer) ? 'Да' : 'Нет'),
      'Ответ: ' + answer,
      'Количество гостей: ' + guests
    ].join('\n');
  }

  function handleSubmit(event) {
    var form = event.target;
    if (!form || !form.closest || !form.closest('.tn-atom__form')) return;

    var name = getFieldValue(form, 'name');
    var answer = getFieldValue(form, 'answer');

    if (!name || !answer) return;

    event.preventDefault();
    event.stopPropagation();
    event.stopImmediatePropagation();

    var url = 'https://wa.me/' + phone + '?text=' + encodeURIComponent(buildMessage(name, answer));
    window.location.href = url;
  }

  function handleClick(event) {
    var button = event.target && event.target.closest && event.target.closest('.t-submit');
    if (!button) return;

    var form = button.closest('form');
    if (!form || !form.closest('.tn-atom__form')) return;

    var name = getFieldValue(form, 'name');
    var answer = getFieldValue(form, 'answer');
    if (!name || !answer) return;

    event.preventDefault();
    event.stopPropagation();
    event.stopImmediatePropagation();

    var url = 'https://wa.me/' + phone + '?text=' + encodeURIComponent(buildMessage(name, answer));
    window.location.href = url;
  }

  document.addEventListener('submit', handleSubmit, true);
  document.addEventListener('click', handleClick, true);
})();
