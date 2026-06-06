import Joi from "joi";
import SanitizeHtml from "sanitize-html"

const customJoi = Joi.extend((joi) => {
    return {
        type: 'string',
        base: joi.string(),
        rules: {
            htmlStrip: {
                method(allowedTags) {
                    return this.$_addRule({ name: 'htmlStrip', args: { allowedTags } });
                },
                args: [
                    'allowedTags'   
                ],
                validate(value, helpers, args, options) {
                    console.log(args.allowedTags);
                    let sanitised = SanitizeHtml(value, {
                        allowedTags: [args.allowedTags],
                        allowedAttributes: {},
                    });

                    if(sanitised !== value)
                        return sanitised;
                        // return helpers.error('fail');
                    else {
                        return value;
                    }
                },
            },
        },
    };
});

export { customJoi }
