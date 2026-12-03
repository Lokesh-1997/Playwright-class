module.exports = {
    default: {
        require: [
            'step_definitions/*.js'
        ],

        paths: ['FeatureFile/*.feature'],

        format: ['progress']
    }
};