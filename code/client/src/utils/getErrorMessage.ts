export const getErrorMessage = (
  err: any,
  defaultMsg = "Something went wrong"
) => {
  if (Array.isArray(err?.response?.data?.message)) {
    return err.response.data.message.join(", ");
  }
  return err?.response?.data?.message || defaultMsg;
};
