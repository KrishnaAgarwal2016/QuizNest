/* =====================================================
   QuizNest - quiz.js
   Runs when the user presses "Submit answers".
   It counts the correct answers, colours each question
   green (correct), red (wrong) or grey (skipped),
   and shows the score at the top of the page.
   In the HTML, the right option has value="correct".
   ===================================================== */

function checkAnswers() {
  var questions = document.getElementsByTagName("fieldset"); // every question on the page
  var score = 0;

  // go through the questions one by one
  for (var i = 0; i < questions.length; i++) {
    var question = questions[i];
    var chosen = question.querySelector("input:checked");          // the option the user picked
    var correct = question.querySelector("input[value='correct']"); // the right option

    // highlight the right answer in green
    correct.parentElement.className = "right-answer";

    if (chosen == null) {
      question.className = "skipped";        // nothing was picked
    } else if (chosen.value == "correct") {
      question.className = "correct";        // right answer
      score = score + 1;
    } else {
      question.className = "wrong";          // wrong answer
    }
  }

  // choose a message for the score
  var total = questions.length;
  var message;
  if (score == total) {
    message = "Perfect score!";
  } else if (score >= total / 2) {
    message = "Good job!";
  } else {
    message = "Keep practising and try again.";
  }

  // show the result box
  var result = document.getElementById("result");
  result.innerHTML = "You scored " + score + " out of " + total + ". " + message;
  result.style.display = "block";
  window.scrollTo(0, 0);   // go back to the top to see the score

  return false;            // stop the form from reloading the page
}
