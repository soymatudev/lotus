const validate = (schema) => (req, res, next) => {
    try {
        req.body = schema.parse(req.body);
        next();
    } catch (error) {
        const issues = error.issues || error.errors;
        if (Array.isArray(issues)) {
            return res.status(400).json({
                message: 'La validación de los datos de entrada ha fallado.',
                errors: issues.map((err) => ({
                    path: Array.isArray(err.path) ? err.path.join('.') : '',
                    message: err.message,
                })),
            });
        }
        next(error);
    }
};

module.exports = validate;
