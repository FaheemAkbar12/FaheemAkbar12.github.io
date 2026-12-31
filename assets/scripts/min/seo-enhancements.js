(() => {
  const base='https://faheemakbar.me/';
  const person={'@type':'Person','@id':base+'#faheem',name:'Faheem Akbar',url:base,image:base+'assets/images/profile/logo.png',jobTitle:'Full-Stack Developer',affiliation:{'@type':'CollegeOrUniversity',name:'Sukkur IBA University'},sameAs:['https://github.com/FaheemAkbar12','https://www.linkedin.com/in/iamfaheemakbar/'],knowsLanguage:['English','Urdu','Sindhi'],knowsAbout:['Full-stack development','Machine learning','Computer vision','Natural language processing']};
  const schema=document.createElement('script');
  schema.type='application/ld+json';
  schema.textContent=JSON.stringify({'@context':'https://schema.org','@graph':[person,{'@type':'WebSite','@id':base+'#site',name:'Faheem Akbar',url:base,author:{'@id':person['@id']}},{'@type':'WebPage',name:document.title,url:document.querySelector('link[rel="canonical"]').href,description:document.querySelector('meta[name="description"]').content,isPartOf:{'@id':base+'#site'},author:{'@id':person['@id']}}]});
  document.head.append(schema);
})();