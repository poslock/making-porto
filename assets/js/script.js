const selectors = document.querySelectorAll(".selector");

  selectors.forEach((selector) => {
    const knob = selector.querySelector(".knob");
    const radios = selector.querySelectorAll('input[type="radio"]');

    function handleClick() {
      selector.classList.toggle("active");

      if (selector.classList.contains("active")) {
        selector.style.removeProperty("--angle");
      } else {
        selector.style.setProperty("--angle", "60deg");

        // Reset radio buttons to first item when menu closes
        radios.forEach((radio, index) => {
          radio.checked = index === 0;
        });
      }
    }

    knob.addEventListener("click", handleClick);
  });

  document.querySelectorAll('input[name="choice-b"]').forEach(radio => {
    radio.addEventListener('change', function() {
        const page = this.value;
        
        if (page === 'refresh') {
            location.reload();
        } else {
            window.location.href = page;
        }
    });
});