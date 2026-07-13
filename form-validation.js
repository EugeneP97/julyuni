$(function () {
  function setError(input, errorEl, message) {
    input.addClass("is-error");
    errorEl.text(message);
  }

  function clearError(input, errorEl) {
    input.removeClass("is-error");
    errorEl.text("");
  }

  $("#submitBtn").on("click", function () {
    let isValid = true;

    ["username", "email", "password", "confirmPassword"].forEach(function (id) {
      const input = $("#" + id);
      const errorEl = $("#" + id + "Error");
      if (input.val().trim() === "") {
        setError(input, errorEl, "this filed must not be empty");
        isValid = false;
      } else {
        clearError(input, errorEl);
      }
    });

    const password = $("#password").val();
    const confirmPassword = $("#confirmPassword").val();
    if (confirmPassword.trim() !== "" && confirmPassword !== password) {
      setError($("#confirmPassword"), $("#confirmPasswordError"), "confirmed password mismatched the password");
      isValid = false;
    }

    if ($(".topic:checked").length === 0) {
      $("#topicsError").text("At least one topic must be selected");
      isValid = false;
    } else {
      $("#topicsError").text("");
    }

    if ($("#gender").val() === "--") {
      $("#genderError").text("please choose your gender");
      isValid = false;
    } else {
      $("#genderError").text("");
    }

    return isValid;
  });
});
