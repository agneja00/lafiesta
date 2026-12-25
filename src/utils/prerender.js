let instantReveal = false;

export const startInstantReveal = () => {
  instantReveal = true;
};

export const endInstantReveal = () => {
  instantReveal = false;
};

export const shouldRevealInstantly = () => instantReveal;
