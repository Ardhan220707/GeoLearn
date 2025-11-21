/* quiz.js - simple multiple choice quiz */
(function(){
  const db = window.GeoData || {};
  const keys = Object.keys(db);
  let current = 0;
  let score = 0;
  let questions = [];

  function buildQuestions(){
    // build simple questions: "Ibu kota provinsi X adalah?"
    questions = keys.map(k => {
      const correct = db[k].ibukota;
      // choose 3 random wrong answers
      const wrong = keys.filter(x=>x!==k).map(x=>db[x].ibukota).sort(()=>0.5-Math.random()).slice(0,3);
      const options = [correct].concat(wrong).sort(()=>0.5-Math.random());
      return {question: 'Ibu kota '+k+' adalah?', answer: correct, options: options, provinsi: k};
    }).sort(()=>0.5-Math.random());
  }

  function showQuestion(){
    const q = questions[current];
    $('#question').text(q.question);
    const opts = $('#options').empty();
    q.options.forEach(opt=>{
      const btn = $('<button class="btn btn-outline-primary btn-lg"></button>');
      btn.text(opt);
      btn.on('click', function(){
        $('.btn-outline-primary').attr('disabled', true);
        if(opt === q.answer){
          score++;
          $(this).removeClass('btn-outline-primary').addClass('btn-success');
        } else {
          $(this).removeClass('btn-outline-primary').addClass('btn-danger');
          // highlight correct
          opts.find('button').each(function(){
            if($(this).text() === q.answer) $(this).removeClass('btn-outline-primary').addClass('btn-success');
          });
        }
        $('#next-btn').removeClass('d-none');
      });
      opts.append(btn);
    });
  }

  $(document).ready(function(){
    $('#start-btn').on('click', function(){
      score = 0; current = 0;
      buildQuestions();
      showQuestion();
      $('#start-btn').addClass('d-none');
      $('#next-btn').removeClass('d-none');
      $('#quiz-result').addClass('d-none');
    });
    $('#next-btn').on('click', function(){
      current++;
      if(current >= questions.length){
        // show result
        $('#quiz-area').addClass('d-none');
        $('#quiz-result').removeClass('d-none').html('<h5>Skor: '+score+' / '+questions.length+'</h5><button id="retry" class="btn btn-primary mt-2">Ulangi</button>');
        $('#next-btn').addClass('d-none');
        $('#start-btn').removeClass('d-none').text('Mulai Lagi');
        $('#retry').on('click', function(){
          $('#quiz-area').removeClass('d-none');
          $('#quiz-result').addClass('d-none');
          $('#start-btn').click();
        });
      } else {
        showQuestion();
      }
    });

    // if loading with hash (provinsi), filter questions to that provinsi first
    const hash = decodeURIComponent(location.hash.replace('#',''));
    if(hash && db[hash]){
      // make only that province question
      $('.btn-outline-primary').attr('disabled', false);
      $('#start-btn').on('click', function(e){
        questions = [{
          question: 'Ibu kota '+hash+' adalah?',
          answer: db[hash].ibukota,
          options: [db[hash].ibukota].concat(Object.keys(db).filter(x=>x!==hash).slice(0,3).map(x=>db[x].ibukota)).sort(()=>0.5-Math.random()),
          provinsi: hash
        }];
      });
    }
  });
})();
