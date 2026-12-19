import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../wayfinder'
/**
* @see \App\Http\Controllers\PasswordCodeController::show
 * @see app/Http/Controllers/PasswordCodeController.php:21
 * @route '/password-code'
 */
export const show = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/password-code',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\PasswordCodeController::show
 * @see app/Http/Controllers/PasswordCodeController.php:21
 * @route '/password-code'
 */
show.url = (options?: RouteQueryOptions) => {
    return show.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\PasswordCodeController::show
 * @see app/Http/Controllers/PasswordCodeController.php:21
 * @route '/password-code'
 */
show.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\PasswordCodeController::show
 * @see app/Http/Controllers/PasswordCodeController.php:21
 * @route '/password-code'
 */
show.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\PasswordCodeController::show
 * @see app/Http/Controllers/PasswordCodeController.php:21
 * @route '/password-code'
 */
    const showForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: show.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\PasswordCodeController::show
 * @see app/Http/Controllers/PasswordCodeController.php:21
 * @route '/password-code'
 */
        showForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\PasswordCodeController::show
 * @see app/Http/Controllers/PasswordCodeController.php:21
 * @route '/password-code'
 */
        showForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })

    show.form = showForm
/**
* @see \App\Http\Controllers\PasswordCodeController::send
 * @see app/Http/Controllers/PasswordCodeController.php:28
 * @route '/password-code/send'
 */
export const send = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: send.url(options),
    method: 'post',
})

send.definition = {
    methods: ["post"],
    url: '/password-code/send',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\PasswordCodeController::send
 * @see app/Http/Controllers/PasswordCodeController.php:28
 * @route '/password-code/send'
 */
send.url = (options?: RouteQueryOptions) => {
    return send.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\PasswordCodeController::send
 * @see app/Http/Controllers/PasswordCodeController.php:28
 * @route '/password-code/send'
 */
send.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: send.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\PasswordCodeController::send
 * @see app/Http/Controllers/PasswordCodeController.php:28
 * @route '/password-code/send'
 */
    const sendForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: send.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\PasswordCodeController::send
 * @see app/Http/Controllers/PasswordCodeController.php:28
 * @route '/password-code/send'
 */
        sendForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: send.url(options),
            method: 'post',
        })

    send.form = sendForm
/**
* @see \App\Http\Controllers\PasswordCodeController::reset
 * @see app/Http/Controllers/PasswordCodeController.php:56
 * @route '/password-code/reset'
 */
export const reset = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: reset.url(options),
    method: 'post',
})

reset.definition = {
    methods: ["post"],
    url: '/password-code/reset',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\PasswordCodeController::reset
 * @see app/Http/Controllers/PasswordCodeController.php:56
 * @route '/password-code/reset'
 */
reset.url = (options?: RouteQueryOptions) => {
    return reset.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\PasswordCodeController::reset
 * @see app/Http/Controllers/PasswordCodeController.php:56
 * @route '/password-code/reset'
 */
reset.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: reset.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\PasswordCodeController::reset
 * @see app/Http/Controllers/PasswordCodeController.php:56
 * @route '/password-code/reset'
 */
    const resetForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: reset.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\PasswordCodeController::reset
 * @see app/Http/Controllers/PasswordCodeController.php:56
 * @route '/password-code/reset'
 */
        resetForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: reset.url(options),
            method: 'post',
        })

    reset.form = resetForm
const passwordCode = {
    show: Object.assign(show, show),
send: Object.assign(send, send),
reset: Object.assign(reset, reset),
}

export default passwordCode