const Question = [
      { question: "Which country has Singapore as its capital city?", option: ["Malaysia","Singapore","Indonesia","Thailand"], correctAnswer: "Singapore", mark: 1, time: 59 },
      { question: "Which city is the capital of Pakistan?", option: ["Karachi","Lahore","Islamabad","Quetta"], correctAnswer: "Islamabad", mark: 1, time: 59 },
      { question: "Which city is the capital of India?", option: ["Delhi","Mumbai","Kolkata","Chennai"], correctAnswer: "Delhi", mark: 1, time: 59 },
      { question: "Which city is the capital of China?", option: ["Shanghai","Beijing","Shenzhen","Guangzhou"], correctAnswer: "Beijing", mark: 1, time: 59 }
    ];

    let questionIndex = 0;
    let totalMarks = 0;
    let timer = 0;
    let interval = null;
    let answered = false;

    const displayQuestion = document.getElementById('displayQuestion');
    const displayOption = document.getElementById('displayOption');
    const currentQuestion = document.getElementById('currentQuestion');
    const totalQuestionNumber = document.getElementById('totalQuestionNumber');
    const timerDisplay = document.getElementById('timerDisplay');
    const result = document.getElementById('result');
    const restartBtn = document.getElementById('restartBtn');

    totalQuestionNumber.textContent = Question.length;

    function renderQuestion(){
      answered = false;
      const q = Question[questionIndex];
      currentQuestion.textContent = questionIndex + 1;
      displayQuestion.textContent = q.question;
      displayOption.innerHTML = "";

      q.option.forEach(opt => {
        const btn = document.createElement('button');
        btn.textContent = opt;
        btn.addEventListener('click', () => {
          if (answered) return;
          answered = true;
          if (opt === q.correctAnswer) totalMarks += q.mark;
          clearInterval(interval);
          setTimeout(nextQuestion, 300);
        });
        displayOption.appendChild(btn);
      });

      clearInterval(interval);
      timer = q.time;
      timerDisplay.textContent = ` Time: ${timer}s`;
      interval = setInterval(() => {
        timer--;
        if (timer <= 0){
          clearInterval(interval);
          if (!answered) { answered = true; setTimeout(nextQuestion, 200); }
        } else {
          timerDisplay.textContent = ` Time: ${timer}s`;
        }
      }, 1000);
    }

    function nextQuestion(){
      clearInterval(interval);
      if (questionIndex + 1 >= Question.length){
        finishQuiz();
      } else {
        questionIndex++;
        renderQuestion();
      }
    }

    function prevQuestion(){
      clearInterval(interval);
      if (questionIndex > 0){
        questionIndex--;
        renderQuestion();
      }
    }

    function finishQuiz(){
      clearInterval(interval);
      displayQuestion.textContent = "";
      displayOption.innerHTML = "";
      timerDisplay.textContent = "";
      const totalPossible = Question.reduce((s,q)=> s+q.mark, 0);
      result.innerHTML = ` Quiz Finished! <br> Marks: ${totalMarks} / ${totalPossible}`;
      restartBtn.style.display = 'inline-block';
    }

    function restartQuiz(){
      questionIndex = 0;
      totalMarks = 0;
      result.textContent = "";
      restartBtn.style.display = 'none';
      renderQuestion();
    }

    renderQuestion();