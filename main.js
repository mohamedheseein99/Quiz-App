// استدعاء العناصر من الصفحة
let section = document.querySelector(".section span");
let countSpan = document.querySelector(".count span");
let bulletsCont = document.querySelector(".bullets");
let bullets = document.querySelector(".bullets .spans");
let areaQ = document.querySelector(".quis-area");
let areaA = document.querySelector(".anser-area");
let submnt = document.querySelector(".submit");
let countdown = document.querySelector(".countdown");
let result = document.querySelector(".result");
let total = document.querySelector(".result .total");
let ranc = document.querySelector(".result .ranc");
let myresult = document.querySelector(".result .my");
let start = document.querySelector(".start");
let type = document.querySelector(".type");
let typeP = document.querySelectorAll(".type p");

// عمل كلاس تنشيط للعنصر المختار لنوع الأسئلة
typeP.forEach(function (li) {
  li.addEventListener("click", function (e) {
    typeP.forEach(function (li) {
      li.classList.remove("avtive");
    });
    e.currentTarget.classList.add("avtive");
  });
});

// متغير ثابت  لتحديد نوع الملف الخاص بالأسئلة
let file = "";
// عمل متغير ثابت يبدأ من 0 عشان الأسئلة
let cureentindex = 0;
// متغير فيه عدد الأسئلة كلها
let qustionNumber;
// متغير ثابت لعدد الأسئلة الصحيحة
let goodAnseres = 0;
//متغير ثابت للوقت والعد التنازلي
let timer;
// اول خطوة هي استدعاء البيانات من ملف الجيسن
start.onclick = () => {
  typeP.forEach(function (p) {
    if (p.className === "avtive") {
      file = `${p.innerHTML}.json`;
      section.innerHTML = p.innerHTML;
    }
  });
  submnt.style.display = "block";
  GetData();
  start.remove();
  type.remove();
};
function GetData() {
  let mydata = new XMLHttpRequest();
  mydata.onreadystatechange = function () {
    if (this.readyState === 4 && this.status === 200) {
      let qustion = JSON.parse(this.responseText);
      qustionNumber = qustion.length;
      total.innerHTML = qustionNumber;
      // عمل النقاط بتاع السؤال
      bolluts(qustionNumber);
      // عمل إحضار للأسءلة
      addData(qustion[cureentindex], qustionNumber);
      //عند ضغط على زر تأكيد، نغيرالسؤال ونشغل فنكشن التحقق من الأجابة، ونعدل النقاط فى الأسفل
      countDown(5, qustionNumber);
      submnt.onclick = () => {
        let goodAnser = qustion[cureentindex].good;
        cureentindex++;
        checkAnser(goodAnser, qustionNumber);
        // اخفاء المحتوي والاجابات للسؤال الحالي
        areaQ.innerHTML = "";
        areaA.innerHTML = "";
        addData(qustion[cureentindex], qustionNumber);
        bollutsClass();
        // تشغيل العد التنازلي للسؤال مع الضغط على الزر
        clearInterval(timer);
        countDown(3, qustionNumber);
      };
    }
  };
  mydata.open("GET", `${file}`, true);
  mydata.send();
}

// فنكشن عمل النقاط فى الأسفل على حسب عدد الأسئلة
function bolluts(num) {
  countSpan.innerHTML = num;
  // لوب على كل سؤال لمعرفة فى أى سؤال نحن الآن
  for (i = 0; i < num; i++) {
    let span = document.createElement("span");
    if (i === 0) {
      span.classList.add("on");
    }
    bullets.appendChild(span);
  }
}

// عمل الفنكشن المسؤلة عن احضار الأسئلة
function addData(obj, count) {
  if (cureentindex < count) {
    // عمل السؤال، ثم إضافته للمكان المحدد
    let Q = document.createElement("h2");
    let textQ = document.createTextNode(obj.title);
    Q.appendChild(textQ);
    areaQ.appendChild(Q);
    // عمل الأجابات الأربعة ومربع الاختيار، ثم إضافتهم للمكان المحدد
    for (i = 1; i <= 4; i++) {
      let mainDiv = document.createElement("div");
      mainDiv.className = "ansers";
      let inputRadue = document.createElement("input");
      inputRadue.name = "anser";
      inputRadue.type = "radio";
      inputRadue.id = `anser-${i}`;
      inputRadue.dataset.ansers = obj[`anser-${i}`];
      let labul = document.createElement("label");
      labul.htmlFor = `anser-${i}`;
      labul.innerHTML = obj[`anser-${i}`];
      mainDiv.appendChild(inputRadue);
      mainDiv.appendChild(labul);
      areaA.appendChild(mainDiv);
    }
  } else {
    areaQ.innerHTML = "انتهت الأسئلة";
    areaQ.style = "font-size: 30px; text-align: center;";
    submnt.innerHTML = "عرض النتيجة";
    submnt.onclick = () => {
      // إظهار النتيجة
      showResult();
    };
  }
}

// عمل فنكشن التحقق من الإجابة وزيادة عدد الأجابات الصح، وايضا تغير السؤال للتالي
function checkAnser(goodAnser) {
  let allAnser = document.getElementsByName("anser");
  let theChose;
  for (i = 0; i < allAnser.length; i++) {
    if (allAnser[i].checked) {
      theChose = allAnser[i].dataset.ansers;
    }
  }
  if (theChose === goodAnser) {
    goodAnseres++;
  }
}
// فنكشن عمل تلوين للنقاط فى الأسفل مع كل سؤال
function bollutsClass() {
  let bulletsSpan = document.querySelectorAll(".bullets .spans span");
  let arrayOFSpans = Array.from(bulletsSpan);
  arrayOFSpans.forEach((span, index) => {
    if (cureentindex === index) {
      span.className = "on";
    }
  });
}

//فنكشن إظهار النتيجة بعد فحص الدرجة
function showResult() {
  areaA.remove();
  areaQ.remove();
  submnt.remove();
  bulletsCont.remove();
  result.style.display = "block";
  myresult.innerHTML = goodAnseres;

  if (goodAnseres >= qustionNumber - 5) {
    ranc.innerHTML = "ممتاز";
    ranc.style = "font-size: 40px; color:#ffc107;";
  } else if (goodAnseres <= qustionNumber / 2) {
    ranc.innerHTML = "سيء";
    ranc.style = "font-size: 40px; color:red;";
  } else if (goodAnseres >= qustionNumber - 7) {
    ranc.innerHTML = "جيد";
    ranc.style = "font-size: 40px; color:#dfef3d;";
  }
}
// فنكشن العد التنازلي للوقت حتي الصفر
function countDown(time, count) {
  if (cureentindex < count) {
    let minuts, secinds;
    timer = setInterval(() => {
      minuts = parseInt(time / 60);
      secinds = parseInt(time % 60);
      minuts = minuts < 10 ? `0${minuts}` : minuts;
      secinds = secinds < 10 ? `0${secinds}` : secinds;
      countdown.innerHTML = `${minuts}:${secinds}`;
      if (--time < 0) {
        clearInterval(timer);
        submnt.click();
      }
    }, 1000);
  }
}
