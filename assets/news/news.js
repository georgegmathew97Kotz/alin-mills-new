const stories=[
  {image:'news-2.jpg',date:'July 6, 2024',title:'إعلان استحواذ مطاحن العين تستحوذ على مجموعة أستارتا'},
  {image:'news-3.jpg',date:'March 19, 2023',title:'The Department of Agriculture and Livestock has concluded a contract.'},
  {image:'news-4.jpg',date:'February 21, 2023',title:'Al-Hazaa Investment Group Acquires Ocean Mills in Al-Fujairah'},
  {image:'news-5.jpg',date:'February 21, 2023',title:'Hazza Group Participates in the Conference & Exhibition Twenty...'},
  {image:'news-6.jpg',date:'February 21, 2023',title:'Al-Hazaa Investment Group Acquires Ocean Mills in Al-Fujairah'},
  {image:'news-7.jpg',date:'July 6, 2024',title:'Al-Hazaa Investment Group will participate in Gulfood 2017 in Dubai'},
  {image:'news-8.jpg',date:'March 19, 2023',title:'Al Hazaa Investment Group Participates in the Conference...'},
  {image:'news-9.jpg',date:'February 21, 2023',title:'Al-Hazaa Investment Group Acquires Ocean Mills in Al-Fujairah'}
];
const additionalStories=[
  {image:'news-more-1.jpg',date:'July 6, 2024',title:'Al Ain Mills announces a new strategic agreement.'},
  {image:'news-more-2.jpg',date:'March 19, 2023',title:'The Department of Agriculture and Livestock concludes a contract.'},
  {image:'news-more-3.jpg',date:'February 21, 2023',title:'Al-Hazaa Investment Group expands its milling operations.'}
];
const grid=document.querySelector('#news-grid');
const search=document.querySelector('#news-search');
const more=document.querySelector('#news-more');
let visible=8;
function renderNews(){
  const all=[...stories,...additionalStories];
  const query=search.value.trim().toLocaleLowerCase();
  const matches=all.filter(story=>story.title.toLocaleLowerCase().includes(query));
  grid.innerHTML=matches.slice(0,visible).map(story=>`<article class="news-card"><a class="news-card-link" href="news-detail.html"><img src="assets/news/${story.image}" alt="" loading="lazy"><time class="news-date">${story.date}</time><h2>${story.title}</h2></a></article>`).join('');
  more.hidden=visible>=matches.length;
}
search.addEventListener('input',()=>{visible=8;renderNews();});
more.addEventListener('click',()=>{visible+=4;renderNews();});
renderNews();
