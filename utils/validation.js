const text = (value) => (value ?? "").toString().trim();

const checkName = (name) => text(name).length > 2;

const checkEmail = (email) => {
  const value = text(email);
  return value.length >= 5 && value.includes("@") && value.includes(".");
};

const checkPassword = (password) => (password ?? "").toString().length > 3;

const checkTitle = (title) => text(title).length > 2;

const checkText = (body) => text(body).length > 5;

// Categoria selecionada: id do MongoDB.
const checkCategory = (category) => /^[a-f\d]{24}$/i.test(text(category));

const checkConfirmPassword = (password, confirm) =>
  checkPassword(password) && password === confirm;

export {
  checkName,
  checkEmail,
  checkPassword,
  checkConfirmPassword,
  checkCategory,
  checkTitle,
  checkText,
};
