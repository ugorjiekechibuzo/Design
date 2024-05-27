const stars = document.querySelectorAll('.stars i');

stars.forEach((star, index) => {
  star.addEventListener('click', () => {
    console.log(index)
   stars.forEach((s, i) => {
    if (i <= index) {
      s.classList.add('active');
    } else {
      s.classList.remove('active');
    }
   });
  });
}); // star is the current element, index is the index of the current element
