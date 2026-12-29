const form = document.querySelector("#attendance-form");
const result = document.querySelector("#result");
const currentPercentage = document.querySelector("#current-percentage");
const message = document.querySelector("#message");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const total = Number(document.querySelector("#total").value);
  const attended = Number(document.querySelector("#attended").value);
  const target = Number(document.querySelector("#target").value);

  result.hidden = false;
  message.className = "message error";

  if (!form.checkValidity() || !Number.isInteger(total) || !Number.isInteger(attended)
      || total < 0 || attended < 0 || target < 0 || target > 100) {
    currentPercentage.textContent = "";
    message.textContent = "Enter whole, non-negative class counts and a required percentage from 0 to 100.";
    return;
  }

  if (attended > total) {
    currentPercentage.textContent = "";
    message.textContent = "Classes attended cannot be greater than classes held.";
    return;
  }

  if (total === 0) {
    currentPercentage.textContent = "";
    message.textContent = "Enter at least one class held to calculate attendance.";
    return;
  }

  const percentage = (attended / total) * 100;
  currentPercentage.textContent = `Current attendance: ${percentage.toFixed(1)}%`;

  if (percentage >= target) {
    message.className = "message safe";

    // At a 0% target, there is no minimum attendance to maintain.
    if (target === 0) {
      message.textContent = "Safe to bunk: no minimum attendance is required.";
      return;
    }

    const classesToBunk = Math.floor(
      (attended - (target / 100) * total) / (target / 100)
    );
    message.textContent = `Safe to bunk ${classesToBunk} ${classesToBunk === 1 ? "class" : "classes"}.`;
  } else if (target === 100) {
    message.className = "message need";
    message.textContent = "A 100% attendance target is no longer mathematically possible.";
  } else {
    message.className = "message need";
    const classesToAttend = Math.ceil(
      ((target / 100) * total - attended) / (1 - (target / 100))
    );
    message.textContent = `Need to attend ${classesToAttend} ${classesToAttend === 1 ? "class" : "classes"} in a row.`;
  }
});
