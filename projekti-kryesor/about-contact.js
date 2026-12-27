$(document).ready(function () {
  $("#current-year").text(new Date().getFullYear());

  $(".faq-question").on("click", function () {
    const $btn = $(this);
    const $answer = $btn.next(".faq-answer");
    const isExpanded = $btn.attr("aria-expanded") === "true";

    $btn.attr("aria-expanded", String(!isExpanded));
    $btn.toggleClass("active");
    $answer.stop(true, true).slideToggle(250);
  });

  $("#contact-message").on("input", function () {
    const len = $(this).val().length;
    $("#char-count").text(`${len} / 200 karaktere`);
  });

  function setFieldError(inputId, errorId, message) {
    const input = document.getElementById(inputId);
    const err = document.getElementById(errorId);
    if (message) {
      input.classList.add("input-error");
      err.textContent = message;
      return false;
    }
    input.classList.remove("input-error");
    err.textContent = "";
    return true;
  }

  function showSuccessBanner(selector, message) {
    $(selector).text(message).stop(true, true).fadeIn(300);
    setTimeout(function () {
      $(selector).fadeOut(400);
    }, 4000);
  }

  $("#propose-form").on("submit", function (e) {
    e.preventDefault();

    const spotName = $("#spot-name").val().trim();
    const spotCity = $("#spot-city").val();
    const spotCategory = $("#spot-category").val();
    const spotDesc = $("#spot-desc").val().trim();
    const spotImage = $("#spot-image").val().trim();

    let isValid = true;

    isValid =
      setFieldError(
        "spot-name",
        "err-spot-name",
        spotName.length < 3
          ? "Emri i vendit duhet të ketë të paktën 3 shkronja."
          : "",
      ) && isValid;
    isValid =
      setFieldError(
        "spot-city",
        "err-spot-city",
        !spotCity ? "Ju lutem zgjidhni një qytet." : "",
      ) && isValid;
    isValid =
      setFieldError(
        "spot-category",
        "err-spot-category",
        !spotCategory ? "Ju lutem zgjidhni një kategori." : "",
      ) && isValid;
    isValid =
      setFieldError(
        "spot-desc",
        "err-spot-desc",
        spotDesc.length < 10
          ? "Përshkrimi duhet të ketë të paktën 10 karaktere."
          : "",
      ) && isValid;
    isValid =
      setFieldError(
        "spot-image",
        "err-spot-image",
        spotImage && !/^https?:\/\/.+/i.test(spotImage)
          ? "Linku i fotos duhet të fillojë me http:// ose https://."
          : "",
      ) && isValid;

    if (isValid) {
      this.reset();
      showSuccessBanner(
        "#propose-success",
        `Faleminderit! Propozimi për "${spotName}" (${spotCity}) u dërgua me sukses.`,
      );
    }
  });

  $("#contact-form").on("submit", function (e) {
    e.preventDefault();

    const name = $("#contact-name").val().trim();
    const email = $("#contact-email").val().trim();
    const subject = $("#contact-subject").val().trim();
    const message = $("#contact-message").val().trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    let isValid = true;

    isValid =
      setFieldError(
        "contact-name",
        "err-contact-name",
        name.length < 3
          ? "Ju lutem shkruani emrin e plotë (min. 3 shkronja)."
          : "",
      ) && isValid;
    isValid =
      setFieldError(
        "contact-email",
        "err-contact-email",
        !emailRegex.test(email)
          ? "Ju lutem shkruani një email të vlefshëm."
          : "",
      ) && isValid;
    isValid =
      setFieldError(
        "contact-subject",
        "err-contact-subject",
        subject.length < 3
          ? "Subjekti duhet të ketë të paktën 3 shkronja."
          : "",
      ) && isValid;
    isValid =
      setFieldError(
        "contact-message",
        "err-contact-message",
        message.length < 10
          ? "Mesazhi duhet të ketë të paktën 10 karaktere."
          : "",
      ) && isValid;

    if (isValid) {
      this.reset();
      $("#char-count").text("0 / 200 karaktere");
      showSuccessBanner(
        "#contact-success",
        `Faleminderit ${name}! Mesazhi yt u dërgua me sukses.`,
      );
    }
  });
});
