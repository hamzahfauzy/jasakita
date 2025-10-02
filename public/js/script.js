window.onscroll = function() {navScroll()};
window.onresize = function() {navScroll()};

function navScroll() {
  if(document.querySelector('.hero-nav').offsetParent == null) return
  if (document.body.scrollTop > 85 || document.documentElement.scrollTop > 85) {
    document.querySelector('.sticky-main-nav').classList.add('nav-show');
  } else {
    document.querySelector('.sticky-main-nav').classList.remove('nav-show');
    document.querySelector('.sticky-main-nav').style.removeProperty('display');
  }
}