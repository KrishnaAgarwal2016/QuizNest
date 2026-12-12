QuizNest - AAT-2 (Essentials of Information Technology)
Problem statement 12: Quiz Interface Page

HOW TO RUN
Unzip the folder and double-click index.html. No internet is needed.

FILES
  index.html          Home page: headline, sample question, how it works, subject cards
  categories.html     The four subjects, quiz rules (list) and marking scheme (table)
  quiz-web.html       Web Basics quiz (10 questions)
  quiz-computer.html  Computer Fundamentals quiz (10 questions)
  quiz-science.html   Science quiz (10 questions)
  quiz-places.html    Guess the Place picture quiz (5 photos)
  css/style.css       One external stylesheet used by every page
  js/quiz.js          Checks the answers when Submit is pressed (the only JavaScript)
  images/             Logo, subject icons and the 5 place photos
  fonts/              The two fonts used (so the site works offline)

HOW THE QUIZ WORKS
Each question is a <fieldset> with a <legend> (the question) and four
radio buttons. The right option has value="correct". When Submit is
pressed, quiz.js counts the correct answers, colours each question and
shows the score. "Clear all" is an HTML reset button.
