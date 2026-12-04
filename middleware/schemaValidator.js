const validate = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true,
    });

    if (error) {
      const errors = error.details.map((details) => {
        return details.message;
      });
      return res.status(400).json({
        success: false,
        message: errors,
      });
    }

    next();
  };
};

export default validate;
