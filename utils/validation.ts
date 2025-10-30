export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePassword = (password: string): boolean => {
  return password.length >= 8;
};

export const validateTodoTitle = (title: string): boolean => {
  return title.trim().length > 0 && title.trim().length <= 200;
};

export const validateGroupName = (name: string): boolean => {
  return name.trim().length > 0 && name.trim().length <= 50;
};
