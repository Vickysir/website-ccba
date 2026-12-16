const prefix = 'data-';
class HomeNewsItem extends HTMLElement {
  constructor() {
    super();
  }
  connectedCallback() {
    const templatElem = document.getElementById('home-news-item');
    const content = templatElem.content.cloneNode(true);
    const url = this.getAttribute(`${prefix}src`);
    content.querySelector('a').href = this.getAttribute(`${prefix}href`);
    content.querySelector('a').title = this.getAttribute(`${prefix}title`);
    content.querySelector('img').remove();
    content.querySelector('.text').textContent = this.getAttribute(`${prefix}title`);
    content.querySelector('span').textContent = this.getAttribute(`${prefix}time`);
  
    if (url) {
      content.querySelector('.pro-img').style.backgroundImage = `url('${url}')`;
    } else {
      content.querySelector('.pro-img').style.backgroundColor = '#f2f2f2';
    }
    content.querySelector('.pro-img').style.backgroundSize = 'cover';
    content.querySelector('.pro-img').style.backgroundPosition =
      'center center';
    this.appendChild(content); 
  }
}
window.customElements.define('home-news-item', HomeNewsItem);

function renderItems(data) {
  const parentNode = document.querySelector('#inxnews-list1 > ul');
  data.slice(0, 6).forEach(item => {
    const liNode = document.createElement("home-news-item");
    liNode.setAttribute('data-title', item.title);
    liNode.setAttribute('data-href', `./news/detail.html?${item.id}`);
    liNode.setAttribute('data-time', item.time);
    liNode.setAttribute('data-src', item.imgPwd);
    liNode.setAttribute('class', "swiper-slide")
    parentNode.appendChild(liNode);
  });
}

function renderEnterprisesItem(data) {
  const list = document.getElementById('inxenterprises-list1');
  const template = document.getElementById('home-enterprises-item');
  data.slice(0, 6).forEach(item => {
    const card = template.content.cloneNode(true);
    const photo = card.querySelector('img');
    photo.src = item.url;
    photo.style.objectPosition = item.imagePosition || 'center';
    if (item.fitWidth) {
      photo.style.objectFit = 'contain';
      photo.style.backgroundColor = '#19191b';
    }
    card.querySelector('h3').textContent = item.title;
    list.appendChild(card);
  });
}
