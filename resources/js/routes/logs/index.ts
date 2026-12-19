import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Http\Controllers\ReadingLogController::index
 * @see app/Http/Controllers/ReadingLogController.php:16
 * @route '/logs'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/logs',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\ReadingLogController::index
 * @see app/Http/Controllers/ReadingLogController.php:16
 * @route '/logs'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\ReadingLogController::index
 * @see app/Http/Controllers/ReadingLogController.php:16
 * @route '/logs'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\ReadingLogController::index
 * @see app/Http/Controllers/ReadingLogController.php:16
 * @route '/logs'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\ReadingLogController::index
 * @see app/Http/Controllers/ReadingLogController.php:16
 * @route '/logs'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\ReadingLogController::index
 * @see app/Http/Controllers/ReadingLogController.php:16
 * @route '/logs'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\ReadingLogController::index
 * @see app/Http/Controllers/ReadingLogController.php:16
 * @route '/logs'
 */
        indexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })

    index.form = indexForm
/**
* @see \App\Http\Controllers\ReadingLogController::store
 * @see app/Http/Controllers/ReadingLogController.php:54
 * @route '/logs'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/logs',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\ReadingLogController::store
 * @see app/Http/Controllers/ReadingLogController.php:54
 * @route '/logs'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\ReadingLogController::store
 * @see app/Http/Controllers/ReadingLogController.php:54
 * @route '/logs'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\ReadingLogController::store
 * @see app/Http/Controllers/ReadingLogController.php:54
 * @route '/logs'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\ReadingLogController::store
 * @see app/Http/Controllers/ReadingLogController.php:54
 * @route '/logs'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })

    store.form = storeForm
/**
* @see \App\Http\Controllers\ReadingLogController::update
 * @see app/Http/Controllers/ReadingLogController.php:61
 * @route '/logs/{log}'
 */
export const update = (args: { log: number | { id: number } } | [log: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put","patch"],
    url: '/logs/{log}',
} satisfies RouteDefinition<["put","patch"]>

/**
* @see \App\Http\Controllers\ReadingLogController::update
 * @see app/Http/Controllers/ReadingLogController.php:61
 * @route '/logs/{log}'
 */
update.url = (args: { log: number | { id: number } } | [log: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { log: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { log: args.id }
        }

    if (Array.isArray(args)) {
        args = {
                    log: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        log: typeof args.log === 'object'
                ? args.log.id
                : args.log,
                }

    return update.definition.url
            .replace('{log}', parsedArgs.log.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\ReadingLogController::update
 * @see app/Http/Controllers/ReadingLogController.php:61
 * @route '/logs/{log}'
 */
update.put = (args: { log: number | { id: number } } | [log: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})
/**
* @see \App\Http\Controllers\ReadingLogController::update
 * @see app/Http/Controllers/ReadingLogController.php:61
 * @route '/logs/{log}'
 */
update.patch = (args: { log: number | { id: number } } | [log: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\ReadingLogController::update
 * @see app/Http/Controllers/ReadingLogController.php:61
 * @route '/logs/{log}'
 */
    const updateForm = (args: { log: number | { id: number } } | [log: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\ReadingLogController::update
 * @see app/Http/Controllers/ReadingLogController.php:61
 * @route '/logs/{log}'
 */
        updateForm.put = (args: { log: number | { id: number } } | [log: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
            /**
* @see \App\Http\Controllers\ReadingLogController::update
 * @see app/Http/Controllers/ReadingLogController.php:61
 * @route '/logs/{log}'
 */
        updateForm.patch = (args: { log: number | { id: number } } | [log: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PATCH',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })

    update.form = updateForm
/**
* @see \App\Http\Controllers\ReadingLogController::destroy
 * @see app/Http/Controllers/ReadingLogController.php:70
 * @route '/logs/{log}'
 */
export const destroy = (args: { log: number | { id: number } } | [log: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/logs/{log}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\ReadingLogController::destroy
 * @see app/Http/Controllers/ReadingLogController.php:70
 * @route '/logs/{log}'
 */
destroy.url = (args: { log: number | { id: number } } | [log: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { log: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { log: args.id }
        }

    if (Array.isArray(args)) {
        args = {
                    log: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        log: typeof args.log === 'object'
                ? args.log.id
                : args.log,
                }

    return destroy.definition.url
            .replace('{log}', parsedArgs.log.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\ReadingLogController::destroy
 * @see app/Http/Controllers/ReadingLogController.php:70
 * @route '/logs/{log}'
 */
destroy.delete = (args: { log: number | { id: number } } | [log: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\ReadingLogController::destroy
 * @see app/Http/Controllers/ReadingLogController.php:70
 * @route '/logs/{log}'
 */
    const destroyForm = (args: { log: number | { id: number } } | [log: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\ReadingLogController::destroy
 * @see app/Http/Controllers/ReadingLogController.php:70
 * @route '/logs/{log}'
 */
        destroyForm.delete = (args: { log: number | { id: number } } | [log: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroy.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })

    destroy.form = destroyForm
const logs = {
    index: Object.assign(index, index),
store: Object.assign(store, store),
update: Object.assign(update, update),
destroy: Object.assign(destroy, destroy),
}

export default logs