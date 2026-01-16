// フォームのバリデーション処理
// カスタムバリデーション後、ブラウザのバリデーションも実行

document.addEventListener('DOMContentLoaded', function() {
  const form = document.querySelector('.c-form__main');
  if (!form) return;

  // 共通エラー処理関数
  function handleValidationError(input, isValid, errorMessage) {
    if (!isValid) {
      input.classList.add('error');
      const errorMessageElement = input.nextElementSibling;
      if (errorMessageElement && errorMessageElement.classList.contains('c-form__error-message')) {
        errorMessageElement.textContent = errorMessage;
        errorMessageElement.classList.add('show');
      }
      return true; // エラーあり
    } else {
      input.classList.remove('error');
      const errorMessageElement = input.nextElementSibling;
      if (errorMessageElement && errorMessageElement.classList.contains('c-form__error-message')) {
        errorMessageElement.classList.remove('show');
      }
      return false; // エラーなし
    }
  }

  form.addEventListener('submit', function(e) {
    e.preventDefault();
    let hasError = false;
    let firstErrorInput = null; // 最初のエラー項目を記録

    // カスタム必須チェック＋フォーマットチェック
    const requiredInputs = form.querySelectorAll('input[required], select[required], textarea[required]');
    requiredInputs.forEach(input => {
      const value = input.value.trim();

      // 必須チェック
      const isRequired = value !== '';
      if (handleValidationError(input, isRequired, 'この必須項目を入力してください。')) {
        hasError = true;
        if (!firstErrorInput) firstErrorInput = input; // 最初のエラー項目を記録
      }

      // 値が存在する場合のみフォーマットチェック
      if (value !== '') {
        // name属性による個別バリデーション
        if (input.name === 'tel') {
          // 電話番号フォーマットチェック（12桁の数字のみ）
          const phoneRegex = /^\d{11}$/;
          const isPhoneValid = phoneRegex.test(value);

          if (handleValidationError(input, isPhoneValid, '電話番号の形式が正しくありません。')) {
            hasError = true;
            if (!firstErrorInput) firstErrorInput = input; // 最初のエラー項目を記録
          }
        } else if (input.name === 'email') {
          // メールアドレスフォーマットチェック（mail.phpのcheckMail関数と同等）
          const emailArray = value.split('@');
          const emailRegex = /^[\.!#%&\-_0-9a-zA-Z\?\/\+]+@[!#%&\-_0-9a-zA-Z]+(\.[!#%&\-_0-9a-zA-Z]+)+$/;
          const isEmailValid = emailRegex.test(value) && emailArray.length === 2;

          if (handleValidationError(input, isEmailValid, 'メールアドレスの形式が正しくありません。')) {
            hasError = true;
            if (!firstErrorInput) firstErrorInput = input; // 最初のエラー項目を記録
          }
        }
      }
    });

    // エラーがある場合は最初のエラー項目にスクロール
    if (hasError && firstErrorInput) {
      firstErrorInput.scrollIntoView({
        behavior: 'smooth',
        block: 'center'
      });
      firstErrorInput.focus(); // フォーカスも当てる
      return; // 送信を中止
    }

    // エラーがない場合のみ送信
    if (!hasError) {
      form.submit();
    }
  });

  // selectの色切り替え
  var selects = document.querySelectorAll('select');
  selects.forEach(function(select) {
    function updateColor() {
      if (select.value === "") {
        select.style.color = "#bbb";
      } else {
        select.style.color = "#333";
      }
    }
    updateColor();
    select.addEventListener('change', updateColor);
  });
});