export const errorLogger = (error: unknown) => {
  if (error instanceof Error) {
    console.error(`Event Bus Error: ${error.message}`);
  } else {
    console.error(`Event Bus Error: ${JSON.stringify(error)}`);
  }
};
