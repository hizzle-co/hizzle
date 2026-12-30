# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [1.5.3](https://github.com/hizzle-co/hizzle/compare/%40hizzlewp%2Fstore%400.0.2...%40hizzlewp%2Fstore%401.5.3) (2026-12-30)

### Bug Fixes

* add box-sizing to badge component ([5d35210](https://github.com/hizzle-co/hizzle/commit/5d35210a0e72391f6f648dc26989956f6a2c4abb))
* **deps:** update dependency uuid to v13 ([#148](https://github.com/hizzle-co/hizzle/issues/148)) ([3e716bc](https://github.com/hizzle-co/hizzle/commit/3e716bc3b54f65991d01cdad21ce15aa1ad1d81b))
* enhance shouldInvalidate logic to include recordId for cache invalidation ([9a31d72](https://github.com/hizzle-co/hizzle/commit/9a31d728ebb21e91b6e9d3a40d42d16bd9b1b70d))
* ensure getCollectionRecordEdits returns an empty object for undefined edits ([c09cd83](https://github.com/hizzle-co/hizzle/commit/c09cd83279898f09a2ee16188b3725f7e9f5993a))
* extend editCollectionRecord options to include isCached parameter ([f767014](https://github.com/hizzle-co/hizzle/commit/f767014203ff3078b4d86848502ef4fc46e3549f))

### Features

* add bulk update functionality for collection records with a user-friendly edit form and modal interface ([2bff479](https://github.com/hizzle-co/hizzle/commit/2bff479368f5f6ebc21402be0b86237da971430b))
* add EditRecordForm component and enhance store-ui styles ([d903be0](https://github.com/hizzle-co/hizzle/commit/d903be02f0c152e5a7cfcdefa49e675ecbab017d))
* add invalidation for collection record overview resolution in remote actions ([d867adb](https://github.com/hizzle-co/hizzle/commit/d867adb1c568aa8f212c513c85feb977db3bc959))
* add isSaving and savingError properties to RecordResolution interface ([cbe2b3a](https://github.com/hizzle-co/hizzle/commit/cbe2b3a595db12d07ee1a522af1a2ee64285b7e5))
* add selection management for collection records with toggle actions and query state updates ([1c539af](https://github.com/hizzle-co/hizzle/commit/1c539af2b2e94494346e5e505d0ede337cee3f23))
* enhance record viewing experience with new Tabs component and improved layout for titles and actions ([dc358ce](https://github.com/hizzle-co/hizzle/commit/dc358ce4ebfc84ea06e8f10a8224915883ed2872))
* enhance table component with pagination, sorting, and loading states; improve styling and add empty message support ([8b29e0d](https://github.com/hizzle-co/hizzle/commit/8b29e0d6c80fc8f4d9ffbb9efb9ed9015ef93f29))
* implement batch action handling for collection records with cache invalidation support ([519c3ac](https://github.com/hizzle-co/hizzle/commit/519c3ac27b04a2f110e4cb3997423845194bea30))
* implement bulk delete functionality for collection records with user confirmation modal ([b4f6f0a](https://github.com/hizzle-co/hizzle/commit/b4f6f0ab1d9d6572235318e58cefa3252f662b72))
* implement collection record overview functionality with new action, reducer, and selector ([4793c47](https://github.com/hizzle-co/hizzle/commit/4793c47eb7170a4a84ee01aaa032f167cc8e27dd))
* implement remote actions handling in the store with new selectors, actions, and reducer integration ([dbb989d](https://github.com/hizzle-co/hizzle/commit/dbb989d1614783641a8c71f323de9f0c88255011))
* **store:** support unsaved records via store-managed draft keys ([#195](https://github.com/hizzle-co/hizzle/issues/195)) ([3e2ffa2](https://github.com/hizzle-co/hizzle/commit/3e2ffa2ed9151d82b93c1d52f8d1b5881acf9fc5))
* **types:** add SavedFilter type and defaultFilters to CollectionConfig ([79ae47b](https://github.com/hizzle-co/hizzle/commit/79ae47bf5e1e8f44e98e24f2e4f0b41687f9e8dc))
* **types:** add StoreConfig and ThunkArgs types ([be09e8e](https://github.com/hizzle-co/hizzle/commit/be09e8e9d607d7c0b5168de427823d8f64779d7c))
* update selection management for collection records to use a boolean map for selected state and refactor related actions and reducers ([b8b4110](https://github.com/hizzle-co/hizzle/commit/b8b4110403c51de72599f188c0fd35dda506bcc6))


## [1.5.2](https://github.com/hizzle-co/hizzle/compare/%40hizzlewp%2Fstore%400.0.2...%40hizzlewp%2Fstore%401.5.2) (2026-12-24)

### Bug Fixes

* add box-sizing to badge component ([5d35210](https://github.com/hizzle-co/hizzle/commit/5d35210a0e72391f6f648dc26989956f6a2c4abb))
* **deps:** update dependency uuid to v13 ([#148](https://github.com/hizzle-co/hizzle/issues/148)) ([3e716bc](https://github.com/hizzle-co/hizzle/commit/3e716bc3b54f65991d01cdad21ce15aa1ad1d81b))
* enhance shouldInvalidate logic to include recordId for cache invalidation ([9a31d72](https://github.com/hizzle-co/hizzle/commit/9a31d728ebb21e91b6e9d3a40d42d16bd9b1b70d))
* ensure getCollectionRecordEdits returns an empty object for undefined edits ([c09cd83](https://github.com/hizzle-co/hizzle/commit/c09cd83279898f09a2ee16188b3725f7e9f5993a))
* extend editCollectionRecord options to include isCached parameter ([f767014](https://github.com/hizzle-co/hizzle/commit/f767014203ff3078b4d86848502ef4fc46e3549f))

### Features

* add bulk update functionality for collection records with a user-friendly edit form and modal interface ([2bff479](https://github.com/hizzle-co/hizzle/commit/2bff479368f5f6ebc21402be0b86237da971430b))
* add EditRecordForm component and enhance store-ui styles ([d903be0](https://github.com/hizzle-co/hizzle/commit/d903be02f0c152e5a7cfcdefa49e675ecbab017d))
* add invalidation for collection record overview resolution in remote actions ([d867adb](https://github.com/hizzle-co/hizzle/commit/d867adb1c568aa8f212c513c85feb977db3bc959))
* add isSaving and savingError properties to RecordResolution interface ([cbe2b3a](https://github.com/hizzle-co/hizzle/commit/cbe2b3a595db12d07ee1a522af1a2ee64285b7e5))
* add selection management for collection records with toggle actions and query state updates ([1c539af](https://github.com/hizzle-co/hizzle/commit/1c539af2b2e94494346e5e505d0ede337cee3f23))
* enhance record viewing experience with new Tabs component and improved layout for titles and actions ([dc358ce](https://github.com/hizzle-co/hizzle/commit/dc358ce4ebfc84ea06e8f10a8224915883ed2872))
* enhance table component with pagination, sorting, and loading states; improve styling and add empty message support ([8b29e0d](https://github.com/hizzle-co/hizzle/commit/8b29e0d6c80fc8f4d9ffbb9efb9ed9015ef93f29))
* implement batch action handling for collection records with cache invalidation support ([519c3ac](https://github.com/hizzle-co/hizzle/commit/519c3ac27b04a2f110e4cb3997423845194bea30))
* implement bulk delete functionality for collection records with user confirmation modal ([b4f6f0a](https://github.com/hizzle-co/hizzle/commit/b4f6f0ab1d9d6572235318e58cefa3252f662b72))
* implement collection record overview functionality with new action, reducer, and selector ([4793c47](https://github.com/hizzle-co/hizzle/commit/4793c47eb7170a4a84ee01aaa032f167cc8e27dd))
* implement remote actions handling in the store with new selectors, actions, and reducer integration ([dbb989d](https://github.com/hizzle-co/hizzle/commit/dbb989d1614783641a8c71f323de9f0c88255011))
* **store:** support unsaved records via store-managed draft keys ([#195](https://github.com/hizzle-co/hizzle/issues/195)) ([3e2ffa2](https://github.com/hizzle-co/hizzle/commit/3e2ffa2ed9151d82b93c1d52f8d1b5881acf9fc5))
* **types:** add SavedFilter type and defaultFilters to CollectionConfig ([79ae47b](https://github.com/hizzle-co/hizzle/commit/79ae47bf5e1e8f44e98e24f2e4f0b41687f9e8dc))
* **types:** add StoreConfig and ThunkArgs types ([be09e8e](https://github.com/hizzle-co/hizzle/commit/be09e8e9d607d7c0b5168de427823d8f64779d7c))
* update selection management for collection records to use a boolean map for selected state and refactor related actions and reducers ([b8b4110](https://github.com/hizzle-co/hizzle/commit/b8b4110403c51de72599f188c0fd35dda506bcc6))


## [1.5.1](https://github.com/hizzle-co/hizzle/compare/%40hizzlewp%2Fstore%400.0.2...%40hizzlewp%2Fstore%401.5.1) (2026-12-18)

### Bug Fixes

* add box-sizing to badge component ([5d35210](https://github.com/hizzle-co/hizzle/commit/5d35210a0e72391f6f648dc26989956f6a2c4abb))
* **deps:** update dependency uuid to v13 ([#148](https://github.com/hizzle-co/hizzle/issues/148)) ([3e716bc](https://github.com/hizzle-co/hizzle/commit/3e716bc3b54f65991d01cdad21ce15aa1ad1d81b))
* enhance shouldInvalidate logic to include recordId for cache invalidation ([9a31d72](https://github.com/hizzle-co/hizzle/commit/9a31d728ebb21e91b6e9d3a40d42d16bd9b1b70d))
* ensure getCollectionRecordEdits returns an empty object for undefined edits ([c09cd83](https://github.com/hizzle-co/hizzle/commit/c09cd83279898f09a2ee16188b3725f7e9f5993a))
* extend editCollectionRecord options to include isCached parameter ([f767014](https://github.com/hizzle-co/hizzle/commit/f767014203ff3078b4d86848502ef4fc46e3549f))

### Features

* add bulk update functionality for collection records with a user-friendly edit form and modal interface ([2bff479](https://github.com/hizzle-co/hizzle/commit/2bff479368f5f6ebc21402be0b86237da971430b))
* add EditRecordForm component and enhance store-ui styles ([d903be0](https://github.com/hizzle-co/hizzle/commit/d903be02f0c152e5a7cfcdefa49e675ecbab017d))
* add invalidation for collection record overview resolution in remote actions ([d867adb](https://github.com/hizzle-co/hizzle/commit/d867adb1c568aa8f212c513c85feb977db3bc959))
* add isSaving and savingError properties to RecordResolution interface ([cbe2b3a](https://github.com/hizzle-co/hizzle/commit/cbe2b3a595db12d07ee1a522af1a2ee64285b7e5))
* add selection management for collection records with toggle actions and query state updates ([1c539af](https://github.com/hizzle-co/hizzle/commit/1c539af2b2e94494346e5e505d0ede337cee3f23))
* enhance record viewing experience with new Tabs component and improved layout for titles and actions ([dc358ce](https://github.com/hizzle-co/hizzle/commit/dc358ce4ebfc84ea06e8f10a8224915883ed2872))
* enhance table component with pagination, sorting, and loading states; improve styling and add empty message support ([8b29e0d](https://github.com/hizzle-co/hizzle/commit/8b29e0d6c80fc8f4d9ffbb9efb9ed9015ef93f29))
* implement batch action handling for collection records with cache invalidation support ([519c3ac](https://github.com/hizzle-co/hizzle/commit/519c3ac27b04a2f110e4cb3997423845194bea30))
* implement bulk delete functionality for collection records with user confirmation modal ([b4f6f0a](https://github.com/hizzle-co/hizzle/commit/b4f6f0ab1d9d6572235318e58cefa3252f662b72))
* implement collection record overview functionality with new action, reducer, and selector ([4793c47](https://github.com/hizzle-co/hizzle/commit/4793c47eb7170a4a84ee01aaa032f167cc8e27dd))
* implement remote actions handling in the store with new selectors, actions, and reducer integration ([dbb989d](https://github.com/hizzle-co/hizzle/commit/dbb989d1614783641a8c71f323de9f0c88255011))
* **store:** support unsaved records via store-managed draft keys ([#195](https://github.com/hizzle-co/hizzle/issues/195)) ([3e2ffa2](https://github.com/hizzle-co/hizzle/commit/3e2ffa2ed9151d82b93c1d52f8d1b5881acf9fc5))
* **types:** add SavedFilter type and defaultFilters to CollectionConfig ([79ae47b](https://github.com/hizzle-co/hizzle/commit/79ae47bf5e1e8f44e98e24f2e4f0b41687f9e8dc))
* **types:** add StoreConfig and ThunkArgs types ([be09e8e](https://github.com/hizzle-co/hizzle/commit/be09e8e9d607d7c0b5168de427823d8f64779d7c))
* update selection management for collection records to use a boolean map for selected state and refactor related actions and reducers ([b8b4110](https://github.com/hizzle-co/hizzle/commit/b8b4110403c51de72599f188c0fd35dda506bcc6))


# [1.5.0](https://github.com/hizzle-co/hizzle/compare/%40hizzlewp%2Fstore%400.0.2...%40hizzlewp%2Fstore%401.5.0) (2026-11-18)

### Bug Fixes

* add box-sizing to badge component ([5d35210](https://github.com/hizzle-co/hizzle/commit/5d35210a0e72391f6f648dc26989956f6a2c4abb))
* **deps:** update dependency uuid to v13 ([#148](https://github.com/hizzle-co/hizzle/issues/148)) ([3e716bc](https://github.com/hizzle-co/hizzle/commit/3e716bc3b54f65991d01cdad21ce15aa1ad1d81b))
* enhance shouldInvalidate logic to include recordId for cache invalidation ([9a31d72](https://github.com/hizzle-co/hizzle/commit/9a31d728ebb21e91b6e9d3a40d42d16bd9b1b70d))
* ensure getCollectionRecordEdits returns an empty object for undefined edits ([c09cd83](https://github.com/hizzle-co/hizzle/commit/c09cd83279898f09a2ee16188b3725f7e9f5993a))
* extend editCollectionRecord options to include isCached parameter ([f767014](https://github.com/hizzle-co/hizzle/commit/f767014203ff3078b4d86848502ef4fc46e3549f))

### Features

* add bulk update functionality for collection records with a user-friendly edit form and modal interface ([2bff479](https://github.com/hizzle-co/hizzle/commit/2bff479368f5f6ebc21402be0b86237da971430b))
* add EditRecordForm component and enhance store-ui styles ([d903be0](https://github.com/hizzle-co/hizzle/commit/d903be02f0c152e5a7cfcdefa49e675ecbab017d))
* add invalidation for collection record overview resolution in remote actions ([d867adb](https://github.com/hizzle-co/hizzle/commit/d867adb1c568aa8f212c513c85feb977db3bc959))
* add isSaving and savingError properties to RecordResolution interface ([cbe2b3a](https://github.com/hizzle-co/hizzle/commit/cbe2b3a595db12d07ee1a522af1a2ee64285b7e5))
* add selection management for collection records with toggle actions and query state updates ([1c539af](https://github.com/hizzle-co/hizzle/commit/1c539af2b2e94494346e5e505d0ede337cee3f23))
* enhance record viewing experience with new Tabs component and improved layout for titles and actions ([dc358ce](https://github.com/hizzle-co/hizzle/commit/dc358ce4ebfc84ea06e8f10a8224915883ed2872))
* enhance table component with pagination, sorting, and loading states; improve styling and add empty message support ([8b29e0d](https://github.com/hizzle-co/hizzle/commit/8b29e0d6c80fc8f4d9ffbb9efb9ed9015ef93f29))
* implement batch action handling for collection records with cache invalidation support ([519c3ac](https://github.com/hizzle-co/hizzle/commit/519c3ac27b04a2f110e4cb3997423845194bea30))
* implement bulk delete functionality for collection records with user confirmation modal ([b4f6f0a](https://github.com/hizzle-co/hizzle/commit/b4f6f0ab1d9d6572235318e58cefa3252f662b72))
* implement collection record overview functionality with new action, reducer, and selector ([4793c47](https://github.com/hizzle-co/hizzle/commit/4793c47eb7170a4a84ee01aaa032f167cc8e27dd))
* implement remote actions handling in the store with new selectors, actions, and reducer integration ([dbb989d](https://github.com/hizzle-co/hizzle/commit/dbb989d1614783641a8c71f323de9f0c88255011))
* **store:** support unsaved records via store-managed draft keys ([#195](https://github.com/hizzle-co/hizzle/issues/195)) ([3e2ffa2](https://github.com/hizzle-co/hizzle/commit/3e2ffa2ed9151d82b93c1d52f8d1b5881acf9fc5))
* **types:** add SavedFilter type and defaultFilters to CollectionConfig ([79ae47b](https://github.com/hizzle-co/hizzle/commit/79ae47bf5e1e8f44e98e24f2e4f0b41687f9e8dc))
* **types:** add StoreConfig and ThunkArgs types ([be09e8e](https://github.com/hizzle-co/hizzle/commit/be09e8e9d607d7c0b5168de427823d8f64779d7c))
* update selection management for collection records to use a boolean map for selected state and refactor related actions and reducers ([b8b4110](https://github.com/hizzle-co/hizzle/commit/b8b4110403c51de72599f188c0fd35dda506bcc6))


## [1.4.5](https://github.com/hizzle-co/hizzle/compare/%40hizzlewp%2Fstore%400.0.2...%40hizzlewp%2Fstore%401.4.5) (2026-10-28)

### Bug Fixes

* add box-sizing to badge component ([5d35210](https://github.com/hizzle-co/hizzle/commit/5d35210a0e72391f6f648dc26989956f6a2c4abb))
* **deps:** update dependency uuid to v13 ([#148](https://github.com/hizzle-co/hizzle/issues/148)) ([3e716bc](https://github.com/hizzle-co/hizzle/commit/3e716bc3b54f65991d01cdad21ce15aa1ad1d81b))
* enhance shouldInvalidate logic to include recordId for cache invalidation ([9a31d72](https://github.com/hizzle-co/hizzle/commit/9a31d728ebb21e91b6e9d3a40d42d16bd9b1b70d))
* ensure getCollectionRecordEdits returns an empty object for undefined edits ([c09cd83](https://github.com/hizzle-co/hizzle/commit/c09cd83279898f09a2ee16188b3725f7e9f5993a))
* extend editCollectionRecord options to include isCached parameter ([f767014](https://github.com/hizzle-co/hizzle/commit/f767014203ff3078b4d86848502ef4fc46e3549f))

### Features

* add bulk update functionality for collection records with a user-friendly edit form and modal interface ([2bff479](https://github.com/hizzle-co/hizzle/commit/2bff479368f5f6ebc21402be0b86237da971430b))
* add EditRecordForm component and enhance store-ui styles ([d903be0](https://github.com/hizzle-co/hizzle/commit/d903be02f0c152e5a7cfcdefa49e675ecbab017d))
* add invalidation for collection record overview resolution in remote actions ([d867adb](https://github.com/hizzle-co/hizzle/commit/d867adb1c568aa8f212c513c85feb977db3bc959))
* add isSaving and savingError properties to RecordResolution interface ([cbe2b3a](https://github.com/hizzle-co/hizzle/commit/cbe2b3a595db12d07ee1a522af1a2ee64285b7e5))
* add selection management for collection records with toggle actions and query state updates ([1c539af](https://github.com/hizzle-co/hizzle/commit/1c539af2b2e94494346e5e505d0ede337cee3f23))
* enhance record viewing experience with new Tabs component and improved layout for titles and actions ([dc358ce](https://github.com/hizzle-co/hizzle/commit/dc358ce4ebfc84ea06e8f10a8224915883ed2872))
* enhance table component with pagination, sorting, and loading states; improve styling and add empty message support ([8b29e0d](https://github.com/hizzle-co/hizzle/commit/8b29e0d6c80fc8f4d9ffbb9efb9ed9015ef93f29))
* implement batch action handling for collection records with cache invalidation support ([519c3ac](https://github.com/hizzle-co/hizzle/commit/519c3ac27b04a2f110e4cb3997423845194bea30))
* implement bulk delete functionality for collection records with user confirmation modal ([b4f6f0a](https://github.com/hizzle-co/hizzle/commit/b4f6f0ab1d9d6572235318e58cefa3252f662b72))
* implement collection record overview functionality with new action, reducer, and selector ([4793c47](https://github.com/hizzle-co/hizzle/commit/4793c47eb7170a4a84ee01aaa032f167cc8e27dd))
* implement remote actions handling in the store with new selectors, actions, and reducer integration ([dbb989d](https://github.com/hizzle-co/hizzle/commit/dbb989d1614783641a8c71f323de9f0c88255011))
* **store:** support unsaved records via store-managed draft keys ([#195](https://github.com/hizzle-co/hizzle/issues/195)) ([3e2ffa2](https://github.com/hizzle-co/hizzle/commit/3e2ffa2ed9151d82b93c1d52f8d1b5881acf9fc5))
* **types:** add SavedFilter type and defaultFilters to CollectionConfig ([79ae47b](https://github.com/hizzle-co/hizzle/commit/79ae47bf5e1e8f44e98e24f2e4f0b41687f9e8dc))
* **types:** add StoreConfig and ThunkArgs types ([be09e8e](https://github.com/hizzle-co/hizzle/commit/be09e8e9d607d7c0b5168de427823d8f64779d7c))
* update selection management for collection records to use a boolean map for selected state and refactor related actions and reducers ([b8b4110](https://github.com/hizzle-co/hizzle/commit/b8b4110403c51de72599f188c0fd35dda506bcc6))


## [1.4.4](https://github.com/hizzle-co/hizzle/compare/%40hizzlewp%2Fstore%400.0.2...%40hizzlewp%2Fstore%401.4.4) (2026-10-25)

### Bug Fixes

* add box-sizing to badge component ([5d35210](https://github.com/hizzle-co/hizzle/commit/5d35210a0e72391f6f648dc26989956f6a2c4abb))
* **deps:** update dependency uuid to v13 ([#148](https://github.com/hizzle-co/hizzle/issues/148)) ([3e716bc](https://github.com/hizzle-co/hizzle/commit/3e716bc3b54f65991d01cdad21ce15aa1ad1d81b))
* enhance shouldInvalidate logic to include recordId for cache invalidation ([9a31d72](https://github.com/hizzle-co/hizzle/commit/9a31d728ebb21e91b6e9d3a40d42d16bd9b1b70d))
* ensure getCollectionRecordEdits returns an empty object for undefined edits ([c09cd83](https://github.com/hizzle-co/hizzle/commit/c09cd83279898f09a2ee16188b3725f7e9f5993a))
* extend editCollectionRecord options to include isCached parameter ([f767014](https://github.com/hizzle-co/hizzle/commit/f767014203ff3078b4d86848502ef4fc46e3549f))

### Features

* add bulk update functionality for collection records with a user-friendly edit form and modal interface ([2bff479](https://github.com/hizzle-co/hizzle/commit/2bff479368f5f6ebc21402be0b86237da971430b))
* add EditRecordForm component and enhance store-ui styles ([d903be0](https://github.com/hizzle-co/hizzle/commit/d903be02f0c152e5a7cfcdefa49e675ecbab017d))
* add invalidation for collection record overview resolution in remote actions ([d867adb](https://github.com/hizzle-co/hizzle/commit/d867adb1c568aa8f212c513c85feb977db3bc959))
* add isSaving and savingError properties to RecordResolution interface ([cbe2b3a](https://github.com/hizzle-co/hizzle/commit/cbe2b3a595db12d07ee1a522af1a2ee64285b7e5))
* add selection management for collection records with toggle actions and query state updates ([1c539af](https://github.com/hizzle-co/hizzle/commit/1c539af2b2e94494346e5e505d0ede337cee3f23))
* enhance record viewing experience with new Tabs component and improved layout for titles and actions ([dc358ce](https://github.com/hizzle-co/hizzle/commit/dc358ce4ebfc84ea06e8f10a8224915883ed2872))
* enhance table component with pagination, sorting, and loading states; improve styling and add empty message support ([8b29e0d](https://github.com/hizzle-co/hizzle/commit/8b29e0d6c80fc8f4d9ffbb9efb9ed9015ef93f29))
* implement batch action handling for collection records with cache invalidation support ([519c3ac](https://github.com/hizzle-co/hizzle/commit/519c3ac27b04a2f110e4cb3997423845194bea30))
* implement bulk delete functionality for collection records with user confirmation modal ([b4f6f0a](https://github.com/hizzle-co/hizzle/commit/b4f6f0ab1d9d6572235318e58cefa3252f662b72))
* implement collection record overview functionality with new action, reducer, and selector ([4793c47](https://github.com/hizzle-co/hizzle/commit/4793c47eb7170a4a84ee01aaa032f167cc8e27dd))
* implement remote actions handling in the store with new selectors, actions, and reducer integration ([dbb989d](https://github.com/hizzle-co/hizzle/commit/dbb989d1614783641a8c71f323de9f0c88255011))
* **store:** support unsaved records via store-managed draft keys ([#195](https://github.com/hizzle-co/hizzle/issues/195)) ([3e2ffa2](https://github.com/hizzle-co/hizzle/commit/3e2ffa2ed9151d82b93c1d52f8d1b5881acf9fc5))
* **types:** add SavedFilter type and defaultFilters to CollectionConfig ([79ae47b](https://github.com/hizzle-co/hizzle/commit/79ae47bf5e1e8f44e98e24f2e4f0b41687f9e8dc))
* **types:** add StoreConfig and ThunkArgs types ([be09e8e](https://github.com/hizzle-co/hizzle/commit/be09e8e9d607d7c0b5168de427823d8f64779d7c))
* update selection management for collection records to use a boolean map for selected state and refactor related actions and reducers ([b8b4110](https://github.com/hizzle-co/hizzle/commit/b8b4110403c51de72599f188c0fd35dda506bcc6))


## [1.4.3](https://github.com/hizzle-co/hizzle/compare/%40hizzlewp%2Fstore%400.0.2...%40hizzlewp%2Fstore%401.4.3) (2026-10-14)

### Bug Fixes

* add box-sizing to badge component ([5d35210](https://github.com/hizzle-co/hizzle/commit/5d35210a0e72391f6f648dc26989956f6a2c4abb))
* **deps:** update dependency uuid to v13 ([#148](https://github.com/hizzle-co/hizzle/issues/148)) ([3e716bc](https://github.com/hizzle-co/hizzle/commit/3e716bc3b54f65991d01cdad21ce15aa1ad1d81b))
* enhance shouldInvalidate logic to include recordId for cache invalidation ([9a31d72](https://github.com/hizzle-co/hizzle/commit/9a31d728ebb21e91b6e9d3a40d42d16bd9b1b70d))
* ensure getCollectionRecordEdits returns an empty object for undefined edits ([c09cd83](https://github.com/hizzle-co/hizzle/commit/c09cd83279898f09a2ee16188b3725f7e9f5993a))
* extend editCollectionRecord options to include isCached parameter ([f767014](https://github.com/hizzle-co/hizzle/commit/f767014203ff3078b4d86848502ef4fc46e3549f))

### Features

* add bulk update functionality for collection records with a user-friendly edit form and modal interface ([2bff479](https://github.com/hizzle-co/hizzle/commit/2bff479368f5f6ebc21402be0b86237da971430b))
* add EditRecordForm component and enhance store-ui styles ([d903be0](https://github.com/hizzle-co/hizzle/commit/d903be02f0c152e5a7cfcdefa49e675ecbab017d))
* add invalidation for collection record overview resolution in remote actions ([d867adb](https://github.com/hizzle-co/hizzle/commit/d867adb1c568aa8f212c513c85feb977db3bc959))
* add isSaving and savingError properties to RecordResolution interface ([cbe2b3a](https://github.com/hizzle-co/hizzle/commit/cbe2b3a595db12d07ee1a522af1a2ee64285b7e5))
* add selection management for collection records with toggle actions and query state updates ([1c539af](https://github.com/hizzle-co/hizzle/commit/1c539af2b2e94494346e5e505d0ede337cee3f23))
* enhance record viewing experience with new Tabs component and improved layout for titles and actions ([dc358ce](https://github.com/hizzle-co/hizzle/commit/dc358ce4ebfc84ea06e8f10a8224915883ed2872))
* enhance table component with pagination, sorting, and loading states; improve styling and add empty message support ([8b29e0d](https://github.com/hizzle-co/hizzle/commit/8b29e0d6c80fc8f4d9ffbb9efb9ed9015ef93f29))
* implement batch action handling for collection records with cache invalidation support ([519c3ac](https://github.com/hizzle-co/hizzle/commit/519c3ac27b04a2f110e4cb3997423845194bea30))
* implement bulk delete functionality for collection records with user confirmation modal ([b4f6f0a](https://github.com/hizzle-co/hizzle/commit/b4f6f0ab1d9d6572235318e58cefa3252f662b72))
* implement collection record overview functionality with new action, reducer, and selector ([4793c47](https://github.com/hizzle-co/hizzle/commit/4793c47eb7170a4a84ee01aaa032f167cc8e27dd))
* implement remote actions handling in the store with new selectors, actions, and reducer integration ([dbb989d](https://github.com/hizzle-co/hizzle/commit/dbb989d1614783641a8c71f323de9f0c88255011))
* **store:** support unsaved records via store-managed draft keys ([#195](https://github.com/hizzle-co/hizzle/issues/195)) ([3e2ffa2](https://github.com/hizzle-co/hizzle/commit/3e2ffa2ed9151d82b93c1d52f8d1b5881acf9fc5))
* **types:** add SavedFilter type and defaultFilters to CollectionConfig ([79ae47b](https://github.com/hizzle-co/hizzle/commit/79ae47bf5e1e8f44e98e24f2e4f0b41687f9e8dc))
* **types:** add StoreConfig and ThunkArgs types ([be09e8e](https://github.com/hizzle-co/hizzle/commit/be09e8e9d607d7c0b5168de427823d8f64779d7c))
* update selection management for collection records to use a boolean map for selected state and refactor related actions and reducers ([b8b4110](https://github.com/hizzle-co/hizzle/commit/b8b4110403c51de72599f188c0fd35dda506bcc6))


## [1.4.2](https://github.com/hizzle-co/hizzle/compare/%40hizzlewp%2Fstore%400.0.2...%40hizzlewp%2Fstore%401.4.2) (2026-09-11)

### Bug Fixes

* add box-sizing to badge component ([5d35210](https://github.com/hizzle-co/hizzle/commit/5d35210a0e72391f6f648dc26989956f6a2c4abb))
* **deps:** update dependency uuid to v13 ([#148](https://github.com/hizzle-co/hizzle/issues/148)) ([3e716bc](https://github.com/hizzle-co/hizzle/commit/3e716bc3b54f65991d01cdad21ce15aa1ad1d81b))
* enhance shouldInvalidate logic to include recordId for cache invalidation ([9a31d72](https://github.com/hizzle-co/hizzle/commit/9a31d728ebb21e91b6e9d3a40d42d16bd9b1b70d))
* ensure getCollectionRecordEdits returns an empty object for undefined edits ([c09cd83](https://github.com/hizzle-co/hizzle/commit/c09cd83279898f09a2ee16188b3725f7e9f5993a))
* extend editCollectionRecord options to include isCached parameter ([f767014](https://github.com/hizzle-co/hizzle/commit/f767014203ff3078b4d86848502ef4fc46e3549f))

### Features

* add bulk update functionality for collection records with a user-friendly edit form and modal interface ([2bff479](https://github.com/hizzle-co/hizzle/commit/2bff479368f5f6ebc21402be0b86237da971430b))
* add EditRecordForm component and enhance store-ui styles ([d903be0](https://github.com/hizzle-co/hizzle/commit/d903be02f0c152e5a7cfcdefa49e675ecbab017d))
* add invalidation for collection record overview resolution in remote actions ([d867adb](https://github.com/hizzle-co/hizzle/commit/d867adb1c568aa8f212c513c85feb977db3bc959))
* add isSaving and savingError properties to RecordResolution interface ([cbe2b3a](https://github.com/hizzle-co/hizzle/commit/cbe2b3a595db12d07ee1a522af1a2ee64285b7e5))
* add selection management for collection records with toggle actions and query state updates ([1c539af](https://github.com/hizzle-co/hizzle/commit/1c539af2b2e94494346e5e505d0ede337cee3f23))
* enhance record viewing experience with new Tabs component and improved layout for titles and actions ([dc358ce](https://github.com/hizzle-co/hizzle/commit/dc358ce4ebfc84ea06e8f10a8224915883ed2872))
* enhance table component with pagination, sorting, and loading states; improve styling and add empty message support ([8b29e0d](https://github.com/hizzle-co/hizzle/commit/8b29e0d6c80fc8f4d9ffbb9efb9ed9015ef93f29))
* implement batch action handling for collection records with cache invalidation support ([519c3ac](https://github.com/hizzle-co/hizzle/commit/519c3ac27b04a2f110e4cb3997423845194bea30))
* implement bulk delete functionality for collection records with user confirmation modal ([b4f6f0a](https://github.com/hizzle-co/hizzle/commit/b4f6f0ab1d9d6572235318e58cefa3252f662b72))
* implement collection record overview functionality with new action, reducer, and selector ([4793c47](https://github.com/hizzle-co/hizzle/commit/4793c47eb7170a4a84ee01aaa032f167cc8e27dd))
* implement remote actions handling in the store with new selectors, actions, and reducer integration ([dbb989d](https://github.com/hizzle-co/hizzle/commit/dbb989d1614783641a8c71f323de9f0c88255011))
* **store:** support unsaved records via store-managed draft keys ([#195](https://github.com/hizzle-co/hizzle/issues/195)) ([3e2ffa2](https://github.com/hizzle-co/hizzle/commit/3e2ffa2ed9151d82b93c1d52f8d1b5881acf9fc5))
* **types:** add SavedFilter type and defaultFilters to CollectionConfig ([79ae47b](https://github.com/hizzle-co/hizzle/commit/79ae47bf5e1e8f44e98e24f2e4f0b41687f9e8dc))
* **types:** add StoreConfig and ThunkArgs types ([be09e8e](https://github.com/hizzle-co/hizzle/commit/be09e8e9d607d7c0b5168de427823d8f64779d7c))
* update selection management for collection records to use a boolean map for selected state and refactor related actions and reducers ([b8b4110](https://github.com/hizzle-co/hizzle/commit/b8b4110403c51de72599f188c0fd35dda506bcc6))


## [1.4.1](https://github.com/hizzle-co/hizzle/compare/%40hizzlewp%2Fstore%400.0.2...%40hizzlewp%2Fstore%401.4.1) (2026-09-09)

### Bug Fixes

* add box-sizing to badge component ([5d35210](https://github.com/hizzle-co/hizzle/commit/5d35210a0e72391f6f648dc26989956f6a2c4abb))
* **deps:** update dependency uuid to v13 ([#148](https://github.com/hizzle-co/hizzle/issues/148)) ([3e716bc](https://github.com/hizzle-co/hizzle/commit/3e716bc3b54f65991d01cdad21ce15aa1ad1d81b))
* enhance shouldInvalidate logic to include recordId for cache invalidation ([9a31d72](https://github.com/hizzle-co/hizzle/commit/9a31d728ebb21e91b6e9d3a40d42d16bd9b1b70d))
* ensure getCollectionRecordEdits returns an empty object for undefined edits ([c09cd83](https://github.com/hizzle-co/hizzle/commit/c09cd83279898f09a2ee16188b3725f7e9f5993a))
* extend editCollectionRecord options to include isCached parameter ([f767014](https://github.com/hizzle-co/hizzle/commit/f767014203ff3078b4d86848502ef4fc46e3549f))

### Features

* add bulk update functionality for collection records with a user-friendly edit form and modal interface ([2bff479](https://github.com/hizzle-co/hizzle/commit/2bff479368f5f6ebc21402be0b86237da971430b))
* add EditRecordForm component and enhance store-ui styles ([d903be0](https://github.com/hizzle-co/hizzle/commit/d903be02f0c152e5a7cfcdefa49e675ecbab017d))
* add invalidation for collection record overview resolution in remote actions ([d867adb](https://github.com/hizzle-co/hizzle/commit/d867adb1c568aa8f212c513c85feb977db3bc959))
* add isSaving and savingError properties to RecordResolution interface ([cbe2b3a](https://github.com/hizzle-co/hizzle/commit/cbe2b3a595db12d07ee1a522af1a2ee64285b7e5))
* add selection management for collection records with toggle actions and query state updates ([1c539af](https://github.com/hizzle-co/hizzle/commit/1c539af2b2e94494346e5e505d0ede337cee3f23))
* enhance record viewing experience with new Tabs component and improved layout for titles and actions ([dc358ce](https://github.com/hizzle-co/hizzle/commit/dc358ce4ebfc84ea06e8f10a8224915883ed2872))
* enhance table component with pagination, sorting, and loading states; improve styling and add empty message support ([8b29e0d](https://github.com/hizzle-co/hizzle/commit/8b29e0d6c80fc8f4d9ffbb9efb9ed9015ef93f29))
* implement batch action handling for collection records with cache invalidation support ([519c3ac](https://github.com/hizzle-co/hizzle/commit/519c3ac27b04a2f110e4cb3997423845194bea30))
* implement bulk delete functionality for collection records with user confirmation modal ([b4f6f0a](https://github.com/hizzle-co/hizzle/commit/b4f6f0ab1d9d6572235318e58cefa3252f662b72))
* implement collection record overview functionality with new action, reducer, and selector ([4793c47](https://github.com/hizzle-co/hizzle/commit/4793c47eb7170a4a84ee01aaa032f167cc8e27dd))
* implement remote actions handling in the store with new selectors, actions, and reducer integration ([dbb989d](https://github.com/hizzle-co/hizzle/commit/dbb989d1614783641a8c71f323de9f0c88255011))
* **store:** support unsaved records via store-managed draft keys ([#195](https://github.com/hizzle-co/hizzle/issues/195)) ([3e2ffa2](https://github.com/hizzle-co/hizzle/commit/3e2ffa2ed9151d82b93c1d52f8d1b5881acf9fc5))
* **types:** add SavedFilter type and defaultFilters to CollectionConfig ([79ae47b](https://github.com/hizzle-co/hizzle/commit/79ae47bf5e1e8f44e98e24f2e4f0b41687f9e8dc))
* **types:** add StoreConfig and ThunkArgs types ([be09e8e](https://github.com/hizzle-co/hizzle/commit/be09e8e9d607d7c0b5168de427823d8f64779d7c))
* update selection management for collection records to use a boolean map for selected state and refactor related actions and reducers ([b8b4110](https://github.com/hizzle-co/hizzle/commit/b8b4110403c51de72599f188c0fd35dda506bcc6))


# [1.4.0](https://github.com/hizzle-co/hizzle/compare/%40hizzlewp%2Fstore%400.0.2...%40hizzlewp%2Fstore%401.4.0) (2026-08-19)

### Bug Fixes

* add box-sizing to badge component ([5d35210](https://github.com/hizzle-co/hizzle/commit/5d35210a0e72391f6f648dc26989956f6a2c4abb))
* **deps:** update dependency uuid to v13 ([#148](https://github.com/hizzle-co/hizzle/issues/148)) ([3e716bc](https://github.com/hizzle-co/hizzle/commit/3e716bc3b54f65991d01cdad21ce15aa1ad1d81b))
* enhance shouldInvalidate logic to include recordId for cache invalidation ([9a31d72](https://github.com/hizzle-co/hizzle/commit/9a31d728ebb21e91b6e9d3a40d42d16bd9b1b70d))
* ensure getCollectionRecordEdits returns an empty object for undefined edits ([c09cd83](https://github.com/hizzle-co/hizzle/commit/c09cd83279898f09a2ee16188b3725f7e9f5993a))
* extend editCollectionRecord options to include isCached parameter ([f767014](https://github.com/hizzle-co/hizzle/commit/f767014203ff3078b4d86848502ef4fc46e3549f))

### Features

* add bulk update functionality for collection records with a user-friendly edit form and modal interface ([2bff479](https://github.com/hizzle-co/hizzle/commit/2bff479368f5f6ebc21402be0b86237da971430b))
* add EditRecordForm component and enhance store-ui styles ([d903be0](https://github.com/hizzle-co/hizzle/commit/d903be02f0c152e5a7cfcdefa49e675ecbab017d))
* add invalidation for collection record overview resolution in remote actions ([d867adb](https://github.com/hizzle-co/hizzle/commit/d867adb1c568aa8f212c513c85feb977db3bc959))
* add isSaving and savingError properties to RecordResolution interface ([cbe2b3a](https://github.com/hizzle-co/hizzle/commit/cbe2b3a595db12d07ee1a522af1a2ee64285b7e5))
* add selection management for collection records with toggle actions and query state updates ([1c539af](https://github.com/hizzle-co/hizzle/commit/1c539af2b2e94494346e5e505d0ede337cee3f23))
* enhance record viewing experience with new Tabs component and improved layout for titles and actions ([dc358ce](https://github.com/hizzle-co/hizzle/commit/dc358ce4ebfc84ea06e8f10a8224915883ed2872))
* enhance table component with pagination, sorting, and loading states; improve styling and add empty message support ([8b29e0d](https://github.com/hizzle-co/hizzle/commit/8b29e0d6c80fc8f4d9ffbb9efb9ed9015ef93f29))
* implement batch action handling for collection records with cache invalidation support ([519c3ac](https://github.com/hizzle-co/hizzle/commit/519c3ac27b04a2f110e4cb3997423845194bea30))
* implement bulk delete functionality for collection records with user confirmation modal ([b4f6f0a](https://github.com/hizzle-co/hizzle/commit/b4f6f0ab1d9d6572235318e58cefa3252f662b72))
* implement collection record overview functionality with new action, reducer, and selector ([4793c47](https://github.com/hizzle-co/hizzle/commit/4793c47eb7170a4a84ee01aaa032f167cc8e27dd))
* implement remote actions handling in the store with new selectors, actions, and reducer integration ([dbb989d](https://github.com/hizzle-co/hizzle/commit/dbb989d1614783641a8c71f323de9f0c88255011))
* **store:** support unsaved records via store-managed draft keys ([#195](https://github.com/hizzle-co/hizzle/issues/195)) ([3e2ffa2](https://github.com/hizzle-co/hizzle/commit/3e2ffa2ed9151d82b93c1d52f8d1b5881acf9fc5))
* **types:** add SavedFilter type and defaultFilters to CollectionConfig ([79ae47b](https://github.com/hizzle-co/hizzle/commit/79ae47bf5e1e8f44e98e24f2e4f0b41687f9e8dc))
* **types:** add StoreConfig and ThunkArgs types ([be09e8e](https://github.com/hizzle-co/hizzle/commit/be09e8e9d607d7c0b5168de427823d8f64779d7c))
* update selection management for collection records to use a boolean map for selected state and refactor related actions and reducers ([b8b4110](https://github.com/hizzle-co/hizzle/commit/b8b4110403c51de72599f188c0fd35dda506bcc6))


## [1.3.17](https://github.com/hizzle-co/hizzle/compare/%40hizzlewp%2Fstore%400.0.2...%40hizzlewp%2Fstore%401.3.17) (2026-08-19)

### Bug Fixes

* add box-sizing to badge component ([5d35210](https://github.com/hizzle-co/hizzle/commit/5d35210a0e72391f6f648dc26989956f6a2c4abb))
* **deps:** update dependency uuid to v13 ([#148](https://github.com/hizzle-co/hizzle/issues/148)) ([3e716bc](https://github.com/hizzle-co/hizzle/commit/3e716bc3b54f65991d01cdad21ce15aa1ad1d81b))
* enhance shouldInvalidate logic to include recordId for cache invalidation ([9a31d72](https://github.com/hizzle-co/hizzle/commit/9a31d728ebb21e91b6e9d3a40d42d16bd9b1b70d))
* ensure getCollectionRecordEdits returns an empty object for undefined edits ([c09cd83](https://github.com/hizzle-co/hizzle/commit/c09cd83279898f09a2ee16188b3725f7e9f5993a))
* extend editCollectionRecord options to include isCached parameter ([f767014](https://github.com/hizzle-co/hizzle/commit/f767014203ff3078b4d86848502ef4fc46e3549f))

### Features

* add bulk update functionality for collection records with a user-friendly edit form and modal interface ([2bff479](https://github.com/hizzle-co/hizzle/commit/2bff479368f5f6ebc21402be0b86237da971430b))
* add EditRecordForm component and enhance store-ui styles ([d903be0](https://github.com/hizzle-co/hizzle/commit/d903be02f0c152e5a7cfcdefa49e675ecbab017d))
* add invalidation for collection record overview resolution in remote actions ([d867adb](https://github.com/hizzle-co/hizzle/commit/d867adb1c568aa8f212c513c85feb977db3bc959))
* add isSaving and savingError properties to RecordResolution interface ([cbe2b3a](https://github.com/hizzle-co/hizzle/commit/cbe2b3a595db12d07ee1a522af1a2ee64285b7e5))
* add selection management for collection records with toggle actions and query state updates ([1c539af](https://github.com/hizzle-co/hizzle/commit/1c539af2b2e94494346e5e505d0ede337cee3f23))
* enhance record viewing experience with new Tabs component and improved layout for titles and actions ([dc358ce](https://github.com/hizzle-co/hizzle/commit/dc358ce4ebfc84ea06e8f10a8224915883ed2872))
* enhance table component with pagination, sorting, and loading states; improve styling and add empty message support ([8b29e0d](https://github.com/hizzle-co/hizzle/commit/8b29e0d6c80fc8f4d9ffbb9efb9ed9015ef93f29))
* implement batch action handling for collection records with cache invalidation support ([519c3ac](https://github.com/hizzle-co/hizzle/commit/519c3ac27b04a2f110e4cb3997423845194bea30))
* implement bulk delete functionality for collection records with user confirmation modal ([b4f6f0a](https://github.com/hizzle-co/hizzle/commit/b4f6f0ab1d9d6572235318e58cefa3252f662b72))
* implement collection record overview functionality with new action, reducer, and selector ([4793c47](https://github.com/hizzle-co/hizzle/commit/4793c47eb7170a4a84ee01aaa032f167cc8e27dd))
* implement remote actions handling in the store with new selectors, actions, and reducer integration ([dbb989d](https://github.com/hizzle-co/hizzle/commit/dbb989d1614783641a8c71f323de9f0c88255011))
* **store:** support unsaved records via store-managed draft keys ([#195](https://github.com/hizzle-co/hizzle/issues/195)) ([3e2ffa2](https://github.com/hizzle-co/hizzle/commit/3e2ffa2ed9151d82b93c1d52f8d1b5881acf9fc5))
* **types:** add SavedFilter type and defaultFilters to CollectionConfig ([79ae47b](https://github.com/hizzle-co/hizzle/commit/79ae47bf5e1e8f44e98e24f2e4f0b41687f9e8dc))
* **types:** add StoreConfig and ThunkArgs types ([be09e8e](https://github.com/hizzle-co/hizzle/commit/be09e8e9d607d7c0b5168de427823d8f64779d7c))
* update selection management for collection records to use a boolean map for selected state and refactor related actions and reducers ([b8b4110](https://github.com/hizzle-co/hizzle/commit/b8b4110403c51de72599f188c0fd35dda506bcc6))


## [1.3.16](https://github.com/hizzle-co/hizzle/compare/%40hizzlewp%2Fstore%400.0.2...%40hizzlewp%2Fstore%401.3.16) (2026-08-05)

### Bug Fixes

* add box-sizing to badge component ([5d35210](https://github.com/hizzle-co/hizzle/commit/5d35210a0e72391f6f648dc26989956f6a2c4abb))
* **deps:** update dependency uuid to v13 ([#148](https://github.com/hizzle-co/hizzle/issues/148)) ([3e716bc](https://github.com/hizzle-co/hizzle/commit/3e716bc3b54f65991d01cdad21ce15aa1ad1d81b))
* enhance shouldInvalidate logic to include recordId for cache invalidation ([9a31d72](https://github.com/hizzle-co/hizzle/commit/9a31d728ebb21e91b6e9d3a40d42d16bd9b1b70d))
* ensure getCollectionRecordEdits returns an empty object for undefined edits ([c09cd83](https://github.com/hizzle-co/hizzle/commit/c09cd83279898f09a2ee16188b3725f7e9f5993a))
* extend editCollectionRecord options to include isCached parameter ([f767014](https://github.com/hizzle-co/hizzle/commit/f767014203ff3078b4d86848502ef4fc46e3549f))

### Features

* add bulk update functionality for collection records with a user-friendly edit form and modal interface ([2bff479](https://github.com/hizzle-co/hizzle/commit/2bff479368f5f6ebc21402be0b86237da971430b))
* add EditRecordForm component and enhance store-ui styles ([d903be0](https://github.com/hizzle-co/hizzle/commit/d903be02f0c152e5a7cfcdefa49e675ecbab017d))
* add invalidation for collection record overview resolution in remote actions ([d867adb](https://github.com/hizzle-co/hizzle/commit/d867adb1c568aa8f212c513c85feb977db3bc959))
* add isSaving and savingError properties to RecordResolution interface ([cbe2b3a](https://github.com/hizzle-co/hizzle/commit/cbe2b3a595db12d07ee1a522af1a2ee64285b7e5))
* add selection management for collection records with toggle actions and query state updates ([1c539af](https://github.com/hizzle-co/hizzle/commit/1c539af2b2e94494346e5e505d0ede337cee3f23))
* enhance record viewing experience with new Tabs component and improved layout for titles and actions ([dc358ce](https://github.com/hizzle-co/hizzle/commit/dc358ce4ebfc84ea06e8f10a8224915883ed2872))
* enhance table component with pagination, sorting, and loading states; improve styling and add empty message support ([8b29e0d](https://github.com/hizzle-co/hizzle/commit/8b29e0d6c80fc8f4d9ffbb9efb9ed9015ef93f29))
* implement batch action handling for collection records with cache invalidation support ([519c3ac](https://github.com/hizzle-co/hizzle/commit/519c3ac27b04a2f110e4cb3997423845194bea30))
* implement bulk delete functionality for collection records with user confirmation modal ([b4f6f0a](https://github.com/hizzle-co/hizzle/commit/b4f6f0ab1d9d6572235318e58cefa3252f662b72))
* implement collection record overview functionality with new action, reducer, and selector ([4793c47](https://github.com/hizzle-co/hizzle/commit/4793c47eb7170a4a84ee01aaa032f167cc8e27dd))
* implement remote actions handling in the store with new selectors, actions, and reducer integration ([dbb989d](https://github.com/hizzle-co/hizzle/commit/dbb989d1614783641a8c71f323de9f0c88255011))
* **store:** support unsaved records via store-managed draft keys ([#195](https://github.com/hizzle-co/hizzle/issues/195)) ([3e2ffa2](https://github.com/hizzle-co/hizzle/commit/3e2ffa2ed9151d82b93c1d52f8d1b5881acf9fc5))
* **types:** add SavedFilter type and defaultFilters to CollectionConfig ([79ae47b](https://github.com/hizzle-co/hizzle/commit/79ae47bf5e1e8f44e98e24f2e4f0b41687f9e8dc))
* **types:** add StoreConfig and ThunkArgs types ([be09e8e](https://github.com/hizzle-co/hizzle/commit/be09e8e9d607d7c0b5168de427823d8f64779d7c))
* update selection management for collection records to use a boolean map for selected state and refactor related actions and reducers ([b8b4110](https://github.com/hizzle-co/hizzle/commit/b8b4110403c51de72599f188c0fd35dda506bcc6))


## [1.3.15](https://github.com/hizzle-co/hizzle/compare/%40hizzlewp%2Fstore%400.0.2...%40hizzlewp%2Fstore%401.3.15) (2026-08-05)

### Bug Fixes

* add box-sizing to badge component ([5d35210](https://github.com/hizzle-co/hizzle/commit/5d35210a0e72391f6f648dc26989956f6a2c4abb))
* **deps:** update dependency uuid to v13 ([#148](https://github.com/hizzle-co/hizzle/issues/148)) ([3e716bc](https://github.com/hizzle-co/hizzle/commit/3e716bc3b54f65991d01cdad21ce15aa1ad1d81b))
* enhance shouldInvalidate logic to include recordId for cache invalidation ([9a31d72](https://github.com/hizzle-co/hizzle/commit/9a31d728ebb21e91b6e9d3a40d42d16bd9b1b70d))
* ensure getCollectionRecordEdits returns an empty object for undefined edits ([c09cd83](https://github.com/hizzle-co/hizzle/commit/c09cd83279898f09a2ee16188b3725f7e9f5993a))
* extend editCollectionRecord options to include isCached parameter ([f767014](https://github.com/hizzle-co/hizzle/commit/f767014203ff3078b4d86848502ef4fc46e3549f))

### Features

* add bulk update functionality for collection records with a user-friendly edit form and modal interface ([2bff479](https://github.com/hizzle-co/hizzle/commit/2bff479368f5f6ebc21402be0b86237da971430b))
* add EditRecordForm component and enhance store-ui styles ([d903be0](https://github.com/hizzle-co/hizzle/commit/d903be02f0c152e5a7cfcdefa49e675ecbab017d))
* add invalidation for collection record overview resolution in remote actions ([d867adb](https://github.com/hizzle-co/hizzle/commit/d867adb1c568aa8f212c513c85feb977db3bc959))
* add isSaving and savingError properties to RecordResolution interface ([cbe2b3a](https://github.com/hizzle-co/hizzle/commit/cbe2b3a595db12d07ee1a522af1a2ee64285b7e5))
* add selection management for collection records with toggle actions and query state updates ([1c539af](https://github.com/hizzle-co/hizzle/commit/1c539af2b2e94494346e5e505d0ede337cee3f23))
* enhance record viewing experience with new Tabs component and improved layout for titles and actions ([dc358ce](https://github.com/hizzle-co/hizzle/commit/dc358ce4ebfc84ea06e8f10a8224915883ed2872))
* enhance table component with pagination, sorting, and loading states; improve styling and add empty message support ([8b29e0d](https://github.com/hizzle-co/hizzle/commit/8b29e0d6c80fc8f4d9ffbb9efb9ed9015ef93f29))
* implement batch action handling for collection records with cache invalidation support ([519c3ac](https://github.com/hizzle-co/hizzle/commit/519c3ac27b04a2f110e4cb3997423845194bea30))
* implement bulk delete functionality for collection records with user confirmation modal ([b4f6f0a](https://github.com/hizzle-co/hizzle/commit/b4f6f0ab1d9d6572235318e58cefa3252f662b72))
* implement collection record overview functionality with new action, reducer, and selector ([4793c47](https://github.com/hizzle-co/hizzle/commit/4793c47eb7170a4a84ee01aaa032f167cc8e27dd))
* implement remote actions handling in the store with new selectors, actions, and reducer integration ([dbb989d](https://github.com/hizzle-co/hizzle/commit/dbb989d1614783641a8c71f323de9f0c88255011))
* **store:** support unsaved records via store-managed draft keys ([#195](https://github.com/hizzle-co/hizzle/issues/195)) ([3e2ffa2](https://github.com/hizzle-co/hizzle/commit/3e2ffa2ed9151d82b93c1d52f8d1b5881acf9fc5))
* **types:** add SavedFilter type and defaultFilters to CollectionConfig ([79ae47b](https://github.com/hizzle-co/hizzle/commit/79ae47bf5e1e8f44e98e24f2e4f0b41687f9e8dc))
* **types:** add StoreConfig and ThunkArgs types ([be09e8e](https://github.com/hizzle-co/hizzle/commit/be09e8e9d607d7c0b5168de427823d8f64779d7c))
* update selection management for collection records to use a boolean map for selected state and refactor related actions and reducers ([b8b4110](https://github.com/hizzle-co/hizzle/commit/b8b4110403c51de72599f188c0fd35dda506bcc6))


## [1.3.14](https://github.com/hizzle-co/hizzle/compare/@hizzlewp/store@0.0.2...@hizzlewp/store@1.3.14) (2026-07-30)



## 1.4.13 (2026-06-29)



## 1.4.12 (2026-06-01)



## 1.4.11 (2026-05-28)


### Bug Fixes

* add box-sizing to badge component ([5d35210](https://github.com/hizzle-co/hizzle/commit/5d35210a0e72391f6f648dc26989956f6a2c4abb))


### Features

* **store:** support unsaved records via store-managed draft keys ([#195](https://github.com/hizzle-co/hizzle/issues/195)) ([3e2ffa2](https://github.com/hizzle-co/hizzle/commit/3e2ffa2ed9151d82b93c1d52f8d1b5881acf9fc5))



## 1.4.10 (2026-04-29)



## 1.4.9 (2026-03-06)



## 1.4.8 (2026-02-23)



## 1.4.7 (2026-01-30)


### Features

* **types:** add StoreConfig and ThunkArgs types ([be09e8e](https://github.com/hizzle-co/hizzle/commit/be09e8e9d607d7c0b5168de427823d8f64779d7c))



## 1.4.6 (2026-01-28)



## 1.4.5 (2026-01-09)



## 1.4.4 (2025-12-17)



## 1.4.3 (2025-12-09)



## 1.4.2 (2025-11-17)



## 1.4.1 (2025-11-17)



# 1.4.0 (2025-11-06)



# 1.3.0 (2025-11-05)



## 1.2.2 (2025-10-06)



## 1.2.1 (2025-09-23)


### Bug Fixes

* **deps:** update dependency uuid to v13 ([#148](https://github.com/hizzle-co/hizzle/issues/148)) ([3e716bc](https://github.com/hizzle-co/hizzle/commit/3e716bc3b54f65991d01cdad21ce15aa1ad1d81b))


### Features

* **types:** add SavedFilter type and defaultFilters to CollectionConfig ([79ae47b](https://github.com/hizzle-co/hizzle/commit/79ae47bf5e1e8f44e98e24f2e4f0b41687f9e8dc))



# 1.2.0 (2025-07-23)



## 1.1.14 (2025-06-24)



## 1.1.13 (2025-06-24)



## 1.1.12 (2025-06-05)



## 1.1.11 (2025-05-03)


### Bug Fixes

* enhance shouldInvalidate logic to include recordId for cache invalidation ([9a31d72](https://github.com/hizzle-co/hizzle/commit/9a31d728ebb21e91b6e9d3a40d42d16bd9b1b70d))



## 1.1.10 (2025-04-27)



## 1.1.9 (2025-04-25)



## 1.1.8 (2025-04-25)



## 1.1.7 (2025-04-24)



## 1.1.6 (2025-04-19)


### Bug Fixes

* ensure getCollectionRecordEdits returns an empty object for undefined edits ([c09cd83](https://github.com/hizzle-co/hizzle/commit/c09cd83279898f09a2ee16188b3725f7e9f5993a))
* extend editCollectionRecord options to include isCached parameter ([f767014](https://github.com/hizzle-co/hizzle/commit/f767014203ff3078b4d86848502ef4fc46e3549f))


### Features

* add bulk update functionality for collection records with a user-friendly edit form and modal interface ([2bff479](https://github.com/hizzle-co/hizzle/commit/2bff479368f5f6ebc21402be0b86237da971430b))
* add EditRecordForm component and enhance store-ui styles ([d903be0](https://github.com/hizzle-co/hizzle/commit/d903be02f0c152e5a7cfcdefa49e675ecbab017d))
* add invalidation for collection record overview resolution in remote actions ([d867adb](https://github.com/hizzle-co/hizzle/commit/d867adb1c568aa8f212c513c85feb977db3bc959))
* add isSaving and savingError properties to RecordResolution interface ([cbe2b3a](https://github.com/hizzle-co/hizzle/commit/cbe2b3a595db12d07ee1a522af1a2ee64285b7e5))
* add selection management for collection records with toggle actions and query state updates ([1c539af](https://github.com/hizzle-co/hizzle/commit/1c539af2b2e94494346e5e505d0ede337cee3f23))
* enhance record viewing experience with new Tabs component and improved layout for titles and actions ([dc358ce](https://github.com/hizzle-co/hizzle/commit/dc358ce4ebfc84ea06e8f10a8224915883ed2872))
* enhance table component with pagination, sorting, and loading states; improve styling and add empty message support ([8b29e0d](https://github.com/hizzle-co/hizzle/commit/8b29e0d6c80fc8f4d9ffbb9efb9ed9015ef93f29))
* implement batch action handling for collection records with cache invalidation support ([519c3ac](https://github.com/hizzle-co/hizzle/commit/519c3ac27b04a2f110e4cb3997423845194bea30))
* implement bulk delete functionality for collection records with user confirmation modal ([b4f6f0a](https://github.com/hizzle-co/hizzle/commit/b4f6f0ab1d9d6572235318e58cefa3252f662b72))
* implement collection record overview functionality with new action, reducer, and selector ([4793c47](https://github.com/hizzle-co/hizzle/commit/4793c47eb7170a4a84ee01aaa032f167cc8e27dd))
* implement remote actions handling in the store with new selectors, actions, and reducer integration ([dbb989d](https://github.com/hizzle-co/hizzle/commit/dbb989d1614783641a8c71f323de9f0c88255011))
* update selection management for collection records to use a boolean map for selected state and refactor related actions and reducers ([b8b4110](https://github.com/hizzle-co/hizzle/commit/b8b4110403c51de72599f188c0fd35dda506bcc6))



## 1.1.5 (2025-04-07)



## 0.0.3 (2023-06-16)





## [1.3.13](https://github.com/hizzle-co/hizzle/compare/@hizzlewp/store@0.0.2...@hizzlewp/store@1.3.13) (2026-06-29)



## 1.4.12 (2026-06-01)



## 1.4.11 (2026-05-28)


### Bug Fixes

* add box-sizing to badge component ([5d35210](https://github.com/hizzle-co/hizzle/commit/5d35210a0e72391f6f648dc26989956f6a2c4abb))


### Features

* **store:** support unsaved records via store-managed draft keys ([#195](https://github.com/hizzle-co/hizzle/issues/195)) ([3e2ffa2](https://github.com/hizzle-co/hizzle/commit/3e2ffa2ed9151d82b93c1d52f8d1b5881acf9fc5))



## 1.4.10 (2026-04-29)



## 1.4.9 (2026-03-06)



## 1.4.8 (2026-02-23)



## 1.4.7 (2026-01-30)


### Features

* **types:** add StoreConfig and ThunkArgs types ([be09e8e](https://github.com/hizzle-co/hizzle/commit/be09e8e9d607d7c0b5168de427823d8f64779d7c))



## 1.4.6 (2026-01-28)



## 1.4.5 (2026-01-09)



## 1.4.4 (2025-12-17)



## 1.4.3 (2025-12-09)



## 1.4.2 (2025-11-17)



## 1.4.1 (2025-11-17)



# 1.4.0 (2025-11-06)



# 1.3.0 (2025-11-05)



## 1.2.2 (2025-10-06)



## 1.2.1 (2025-09-23)


### Bug Fixes

* **deps:** update dependency uuid to v13 ([#148](https://github.com/hizzle-co/hizzle/issues/148)) ([3e716bc](https://github.com/hizzle-co/hizzle/commit/3e716bc3b54f65991d01cdad21ce15aa1ad1d81b))


### Features

* **types:** add SavedFilter type and defaultFilters to CollectionConfig ([79ae47b](https://github.com/hizzle-co/hizzle/commit/79ae47bf5e1e8f44e98e24f2e4f0b41687f9e8dc))



# 1.2.0 (2025-07-23)



## 1.1.14 (2025-06-24)



## 1.1.13 (2025-06-24)



## 1.1.12 (2025-06-05)



## 1.1.11 (2025-05-03)


### Bug Fixes

* enhance shouldInvalidate logic to include recordId for cache invalidation ([9a31d72](https://github.com/hizzle-co/hizzle/commit/9a31d728ebb21e91b6e9d3a40d42d16bd9b1b70d))



## 1.1.10 (2025-04-27)



## 1.1.9 (2025-04-25)



## 1.1.8 (2025-04-25)



## 1.1.7 (2025-04-24)



## 1.1.6 (2025-04-19)


### Bug Fixes

* ensure getCollectionRecordEdits returns an empty object for undefined edits ([c09cd83](https://github.com/hizzle-co/hizzle/commit/c09cd83279898f09a2ee16188b3725f7e9f5993a))
* extend editCollectionRecord options to include isCached parameter ([f767014](https://github.com/hizzle-co/hizzle/commit/f767014203ff3078b4d86848502ef4fc46e3549f))


### Features

* add bulk update functionality for collection records with a user-friendly edit form and modal interface ([2bff479](https://github.com/hizzle-co/hizzle/commit/2bff479368f5f6ebc21402be0b86237da971430b))
* add EditRecordForm component and enhance store-ui styles ([d903be0](https://github.com/hizzle-co/hizzle/commit/d903be02f0c152e5a7cfcdefa49e675ecbab017d))
* add invalidation for collection record overview resolution in remote actions ([d867adb](https://github.com/hizzle-co/hizzle/commit/d867adb1c568aa8f212c513c85feb977db3bc959))
* add isSaving and savingError properties to RecordResolution interface ([cbe2b3a](https://github.com/hizzle-co/hizzle/commit/cbe2b3a595db12d07ee1a522af1a2ee64285b7e5))
* add selection management for collection records with toggle actions and query state updates ([1c539af](https://github.com/hizzle-co/hizzle/commit/1c539af2b2e94494346e5e505d0ede337cee3f23))
* enhance record viewing experience with new Tabs component and improved layout for titles and actions ([dc358ce](https://github.com/hizzle-co/hizzle/commit/dc358ce4ebfc84ea06e8f10a8224915883ed2872))
* enhance table component with pagination, sorting, and loading states; improve styling and add empty message support ([8b29e0d](https://github.com/hizzle-co/hizzle/commit/8b29e0d6c80fc8f4d9ffbb9efb9ed9015ef93f29))
* implement batch action handling for collection records with cache invalidation support ([519c3ac](https://github.com/hizzle-co/hizzle/commit/519c3ac27b04a2f110e4cb3997423845194bea30))
* implement bulk delete functionality for collection records with user confirmation modal ([b4f6f0a](https://github.com/hizzle-co/hizzle/commit/b4f6f0ab1d9d6572235318e58cefa3252f662b72))
* implement collection record overview functionality with new action, reducer, and selector ([4793c47](https://github.com/hizzle-co/hizzle/commit/4793c47eb7170a4a84ee01aaa032f167cc8e27dd))
* implement remote actions handling in the store with new selectors, actions, and reducer integration ([dbb989d](https://github.com/hizzle-co/hizzle/commit/dbb989d1614783641a8c71f323de9f0c88255011))
* update selection management for collection records to use a boolean map for selected state and refactor related actions and reducers ([b8b4110](https://github.com/hizzle-co/hizzle/commit/b8b4110403c51de72599f188c0fd35dda506bcc6))



## 1.1.5 (2025-04-07)



## 0.0.3 (2023-06-16)





## [1.3.12](https://github.com/hizzle-co/hizzle/compare/@hizzlewp/store@0.0.2...@hizzlewp/store@1.3.12) (2026-06-01)



## 1.4.11 (2026-05-28)


### Bug Fixes

* add box-sizing to badge component ([5d35210](https://github.com/hizzle-co/hizzle/commit/5d35210a0e72391f6f648dc26989956f6a2c4abb))


### Features

* **store:** support unsaved records via store-managed draft keys ([#195](https://github.com/hizzle-co/hizzle/issues/195)) ([3e2ffa2](https://github.com/hizzle-co/hizzle/commit/3e2ffa2ed9151d82b93c1d52f8d1b5881acf9fc5))



## 1.4.10 (2026-04-29)



## 1.4.9 (2026-03-06)



## 1.4.8 (2026-02-23)



## 1.4.7 (2026-01-30)


### Features

* **types:** add StoreConfig and ThunkArgs types ([be09e8e](https://github.com/hizzle-co/hizzle/commit/be09e8e9d607d7c0b5168de427823d8f64779d7c))



## 1.4.6 (2026-01-28)



## 1.4.5 (2026-01-09)



## 1.4.4 (2025-12-17)



## 1.4.3 (2025-12-09)



## 1.4.2 (2025-11-17)



## 1.4.1 (2025-11-17)



# 1.4.0 (2025-11-06)



# 1.3.0 (2025-11-05)



## 1.2.2 (2025-10-06)



## 1.2.1 (2025-09-23)


### Bug Fixes

* **deps:** update dependency uuid to v13 ([#148](https://github.com/hizzle-co/hizzle/issues/148)) ([3e716bc](https://github.com/hizzle-co/hizzle/commit/3e716bc3b54f65991d01cdad21ce15aa1ad1d81b))


### Features

* **types:** add SavedFilter type and defaultFilters to CollectionConfig ([79ae47b](https://github.com/hizzle-co/hizzle/commit/79ae47bf5e1e8f44e98e24f2e4f0b41687f9e8dc))



# 1.2.0 (2025-07-23)



## 1.1.14 (2025-06-24)



## 1.1.13 (2025-06-24)



## 1.1.12 (2025-06-05)



## 1.1.11 (2025-05-03)


### Bug Fixes

* enhance shouldInvalidate logic to include recordId for cache invalidation ([9a31d72](https://github.com/hizzle-co/hizzle/commit/9a31d728ebb21e91b6e9d3a40d42d16bd9b1b70d))



## 1.1.10 (2025-04-27)



## 1.1.9 (2025-04-25)



## 1.1.8 (2025-04-25)



## 1.1.7 (2025-04-24)



## 1.1.6 (2025-04-19)


### Bug Fixes

* ensure getCollectionRecordEdits returns an empty object for undefined edits ([c09cd83](https://github.com/hizzle-co/hizzle/commit/c09cd83279898f09a2ee16188b3725f7e9f5993a))
* extend editCollectionRecord options to include isCached parameter ([f767014](https://github.com/hizzle-co/hizzle/commit/f767014203ff3078b4d86848502ef4fc46e3549f))


### Features

* add bulk update functionality for collection records with a user-friendly edit form and modal interface ([2bff479](https://github.com/hizzle-co/hizzle/commit/2bff479368f5f6ebc21402be0b86237da971430b))
* add EditRecordForm component and enhance store-ui styles ([d903be0](https://github.com/hizzle-co/hizzle/commit/d903be02f0c152e5a7cfcdefa49e675ecbab017d))
* add invalidation for collection record overview resolution in remote actions ([d867adb](https://github.com/hizzle-co/hizzle/commit/d867adb1c568aa8f212c513c85feb977db3bc959))
* add isSaving and savingError properties to RecordResolution interface ([cbe2b3a](https://github.com/hizzle-co/hizzle/commit/cbe2b3a595db12d07ee1a522af1a2ee64285b7e5))
* add selection management for collection records with toggle actions and query state updates ([1c539af](https://github.com/hizzle-co/hizzle/commit/1c539af2b2e94494346e5e505d0ede337cee3f23))
* enhance record viewing experience with new Tabs component and improved layout for titles and actions ([dc358ce](https://github.com/hizzle-co/hizzle/commit/dc358ce4ebfc84ea06e8f10a8224915883ed2872))
* enhance table component with pagination, sorting, and loading states; improve styling and add empty message support ([8b29e0d](https://github.com/hizzle-co/hizzle/commit/8b29e0d6c80fc8f4d9ffbb9efb9ed9015ef93f29))
* implement batch action handling for collection records with cache invalidation support ([519c3ac](https://github.com/hizzle-co/hizzle/commit/519c3ac27b04a2f110e4cb3997423845194bea30))
* implement bulk delete functionality for collection records with user confirmation modal ([b4f6f0a](https://github.com/hizzle-co/hizzle/commit/b4f6f0ab1d9d6572235318e58cefa3252f662b72))
* implement collection record overview functionality with new action, reducer, and selector ([4793c47](https://github.com/hizzle-co/hizzle/commit/4793c47eb7170a4a84ee01aaa032f167cc8e27dd))
* implement remote actions handling in the store with new selectors, actions, and reducer integration ([dbb989d](https://github.com/hizzle-co/hizzle/commit/dbb989d1614783641a8c71f323de9f0c88255011))
* update selection management for collection records to use a boolean map for selected state and refactor related actions and reducers ([b8b4110](https://github.com/hizzle-co/hizzle/commit/b8b4110403c51de72599f188c0fd35dda506bcc6))



## 1.1.5 (2025-04-07)



## 0.0.3 (2023-06-16)





## [1.3.11](https://github.com/hizzle-co/hizzle/compare/@hizzlewp/store@0.0.2...@hizzlewp/store@1.3.11) (2026-05-28)


### Bug Fixes

* add box-sizing to badge component ([5d35210](https://github.com/hizzle-co/hizzle/commit/5d35210a0e72391f6f648dc26989956f6a2c4abb))


### Features

* **store:** support unsaved records via store-managed draft keys ([#195](https://github.com/hizzle-co/hizzle/issues/195)) ([3e2ffa2](https://github.com/hizzle-co/hizzle/commit/3e2ffa2ed9151d82b93c1d52f8d1b5881acf9fc5))



## 1.4.10 (2026-04-29)



## 1.4.9 (2026-03-06)



## 1.4.8 (2026-02-23)



## 1.4.7 (2026-01-30)


### Features

* **types:** add StoreConfig and ThunkArgs types ([be09e8e](https://github.com/hizzle-co/hizzle/commit/be09e8e9d607d7c0b5168de427823d8f64779d7c))



## 1.4.6 (2026-01-28)



## 1.4.5 (2026-01-09)



## 1.4.4 (2025-12-17)



## 1.4.3 (2025-12-09)



## 1.4.2 (2025-11-17)



## 1.4.1 (2025-11-17)



# 1.4.0 (2025-11-06)



# 1.3.0 (2025-11-05)



## 1.2.2 (2025-10-06)



## 1.2.1 (2025-09-23)


### Bug Fixes

* **deps:** update dependency uuid to v13 ([#148](https://github.com/hizzle-co/hizzle/issues/148)) ([3e716bc](https://github.com/hizzle-co/hizzle/commit/3e716bc3b54f65991d01cdad21ce15aa1ad1d81b))


### Features

* **types:** add SavedFilter type and defaultFilters to CollectionConfig ([79ae47b](https://github.com/hizzle-co/hizzle/commit/79ae47bf5e1e8f44e98e24f2e4f0b41687f9e8dc))



# 1.2.0 (2025-07-23)



## 1.1.14 (2025-06-24)



## 1.1.13 (2025-06-24)



## 1.1.12 (2025-06-05)



## 1.1.11 (2025-05-03)


### Bug Fixes

* enhance shouldInvalidate logic to include recordId for cache invalidation ([9a31d72](https://github.com/hizzle-co/hizzle/commit/9a31d728ebb21e91b6e9d3a40d42d16bd9b1b70d))



## 1.1.10 (2025-04-27)



## 1.1.9 (2025-04-25)



## 1.1.8 (2025-04-25)



## 1.1.7 (2025-04-24)



## 1.1.6 (2025-04-19)


### Bug Fixes

* ensure getCollectionRecordEdits returns an empty object for undefined edits ([c09cd83](https://github.com/hizzle-co/hizzle/commit/c09cd83279898f09a2ee16188b3725f7e9f5993a))
* extend editCollectionRecord options to include isCached parameter ([f767014](https://github.com/hizzle-co/hizzle/commit/f767014203ff3078b4d86848502ef4fc46e3549f))


### Features

* add bulk update functionality for collection records with a user-friendly edit form and modal interface ([2bff479](https://github.com/hizzle-co/hizzle/commit/2bff479368f5f6ebc21402be0b86237da971430b))
* add EditRecordForm component and enhance store-ui styles ([d903be0](https://github.com/hizzle-co/hizzle/commit/d903be02f0c152e5a7cfcdefa49e675ecbab017d))
* add invalidation for collection record overview resolution in remote actions ([d867adb](https://github.com/hizzle-co/hizzle/commit/d867adb1c568aa8f212c513c85feb977db3bc959))
* add isSaving and savingError properties to RecordResolution interface ([cbe2b3a](https://github.com/hizzle-co/hizzle/commit/cbe2b3a595db12d07ee1a522af1a2ee64285b7e5))
* add selection management for collection records with toggle actions and query state updates ([1c539af](https://github.com/hizzle-co/hizzle/commit/1c539af2b2e94494346e5e505d0ede337cee3f23))
* enhance record viewing experience with new Tabs component and improved layout for titles and actions ([dc358ce](https://github.com/hizzle-co/hizzle/commit/dc358ce4ebfc84ea06e8f10a8224915883ed2872))
* enhance table component with pagination, sorting, and loading states; improve styling and add empty message support ([8b29e0d](https://github.com/hizzle-co/hizzle/commit/8b29e0d6c80fc8f4d9ffbb9efb9ed9015ef93f29))
* implement batch action handling for collection records with cache invalidation support ([519c3ac](https://github.com/hizzle-co/hizzle/commit/519c3ac27b04a2f110e4cb3997423845194bea30))
* implement bulk delete functionality for collection records with user confirmation modal ([b4f6f0a](https://github.com/hizzle-co/hizzle/commit/b4f6f0ab1d9d6572235318e58cefa3252f662b72))
* implement collection record overview functionality with new action, reducer, and selector ([4793c47](https://github.com/hizzle-co/hizzle/commit/4793c47eb7170a4a84ee01aaa032f167cc8e27dd))
* implement remote actions handling in the store with new selectors, actions, and reducer integration ([dbb989d](https://github.com/hizzle-co/hizzle/commit/dbb989d1614783641a8c71f323de9f0c88255011))
* update selection management for collection records to use a boolean map for selected state and refactor related actions and reducers ([b8b4110](https://github.com/hizzle-co/hizzle/commit/b8b4110403c51de72599f188c0fd35dda506bcc6))



## 1.1.5 (2025-04-07)



## 0.0.3 (2023-06-16)





## [1.3.10](https://github.com/hizzle-co/hizzle/compare/@hizzlewp/store@0.0.2...@hizzlewp/store@1.3.10) (2026-04-29)



## 1.4.9 (2026-03-06)



## 1.4.8 (2026-02-23)



## 1.4.7 (2026-01-30)


### Features

* **types:** add StoreConfig and ThunkArgs types ([be09e8e](https://github.com/hizzle-co/hizzle/commit/be09e8e9d607d7c0b5168de427823d8f64779d7c))



## 1.4.6 (2026-01-28)



## 1.4.5 (2026-01-09)



## 1.4.4 (2025-12-17)



## 1.4.3 (2025-12-09)



## 1.4.2 (2025-11-17)



## 1.4.1 (2025-11-17)



# 1.4.0 (2025-11-06)



# 1.3.0 (2025-11-05)



## 1.2.2 (2025-10-06)



## 1.2.1 (2025-09-23)


### Bug Fixes

* **deps:** update dependency uuid to v13 ([#148](https://github.com/hizzle-co/hizzle/issues/148)) ([3e716bc](https://github.com/hizzle-co/hizzle/commit/3e716bc3b54f65991d01cdad21ce15aa1ad1d81b))


### Features

* **types:** add SavedFilter type and defaultFilters to CollectionConfig ([79ae47b](https://github.com/hizzle-co/hizzle/commit/79ae47bf5e1e8f44e98e24f2e4f0b41687f9e8dc))



# 1.2.0 (2025-07-23)



## 1.1.14 (2025-06-24)



## 1.1.13 (2025-06-24)



## 1.1.12 (2025-06-05)



## 1.1.11 (2025-05-03)


### Bug Fixes

* enhance shouldInvalidate logic to include recordId for cache invalidation ([9a31d72](https://github.com/hizzle-co/hizzle/commit/9a31d728ebb21e91b6e9d3a40d42d16bd9b1b70d))



## 1.1.10 (2025-04-27)



## 1.1.9 (2025-04-25)



## 1.1.8 (2025-04-25)



## 1.1.7 (2025-04-24)



## 1.1.6 (2025-04-19)


### Bug Fixes

* ensure getCollectionRecordEdits returns an empty object for undefined edits ([c09cd83](https://github.com/hizzle-co/hizzle/commit/c09cd83279898f09a2ee16188b3725f7e9f5993a))
* extend editCollectionRecord options to include isCached parameter ([f767014](https://github.com/hizzle-co/hizzle/commit/f767014203ff3078b4d86848502ef4fc46e3549f))


### Features

* add bulk update functionality for collection records with a user-friendly edit form and modal interface ([2bff479](https://github.com/hizzle-co/hizzle/commit/2bff479368f5f6ebc21402be0b86237da971430b))
* add EditRecordForm component and enhance store-ui styles ([d903be0](https://github.com/hizzle-co/hizzle/commit/d903be02f0c152e5a7cfcdefa49e675ecbab017d))
* add invalidation for collection record overview resolution in remote actions ([d867adb](https://github.com/hizzle-co/hizzle/commit/d867adb1c568aa8f212c513c85feb977db3bc959))
* add isSaving and savingError properties to RecordResolution interface ([cbe2b3a](https://github.com/hizzle-co/hizzle/commit/cbe2b3a595db12d07ee1a522af1a2ee64285b7e5))
* add selection management for collection records with toggle actions and query state updates ([1c539af](https://github.com/hizzle-co/hizzle/commit/1c539af2b2e94494346e5e505d0ede337cee3f23))
* enhance record viewing experience with new Tabs component and improved layout for titles and actions ([dc358ce](https://github.com/hizzle-co/hizzle/commit/dc358ce4ebfc84ea06e8f10a8224915883ed2872))
* enhance table component with pagination, sorting, and loading states; improve styling and add empty message support ([8b29e0d](https://github.com/hizzle-co/hizzle/commit/8b29e0d6c80fc8f4d9ffbb9efb9ed9015ef93f29))
* implement batch action handling for collection records with cache invalidation support ([519c3ac](https://github.com/hizzle-co/hizzle/commit/519c3ac27b04a2f110e4cb3997423845194bea30))
* implement bulk delete functionality for collection records with user confirmation modal ([b4f6f0a](https://github.com/hizzle-co/hizzle/commit/b4f6f0ab1d9d6572235318e58cefa3252f662b72))
* implement collection record overview functionality with new action, reducer, and selector ([4793c47](https://github.com/hizzle-co/hizzle/commit/4793c47eb7170a4a84ee01aaa032f167cc8e27dd))
* implement remote actions handling in the store with new selectors, actions, and reducer integration ([dbb989d](https://github.com/hizzle-co/hizzle/commit/dbb989d1614783641a8c71f323de9f0c88255011))
* update selection management for collection records to use a boolean map for selected state and refactor related actions and reducers ([b8b4110](https://github.com/hizzle-co/hizzle/commit/b8b4110403c51de72599f188c0fd35dda506bcc6))



## 1.1.5 (2025-04-07)



## 0.0.3 (2023-06-16)





## [1.3.9](https://github.com/hizzle-co/hizzle/compare/@hizzlewp/store@0.0.2...@hizzlewp/store@1.3.9) (2026-03-06)



## 1.4.8 (2026-02-23)



## 1.4.7 (2026-01-30)


### Features

* **types:** add StoreConfig and ThunkArgs types ([be09e8e](https://github.com/hizzle-co/hizzle/commit/be09e8e9d607d7c0b5168de427823d8f64779d7c))



## 1.4.6 (2026-01-28)



## 1.4.5 (2026-01-09)



## 1.4.4 (2025-12-17)



## 1.4.3 (2025-12-09)



## 1.4.2 (2025-11-17)



## 1.4.1 (2025-11-17)



# 1.4.0 (2025-11-06)



# 1.3.0 (2025-11-05)



## 1.2.2 (2025-10-06)



## 1.2.1 (2025-09-23)


### Bug Fixes

* **deps:** update dependency uuid to v13 ([#148](https://github.com/hizzle-co/hizzle/issues/148)) ([3e716bc](https://github.com/hizzle-co/hizzle/commit/3e716bc3b54f65991d01cdad21ce15aa1ad1d81b))


### Features

* **types:** add SavedFilter type and defaultFilters to CollectionConfig ([79ae47b](https://github.com/hizzle-co/hizzle/commit/79ae47bf5e1e8f44e98e24f2e4f0b41687f9e8dc))



# 1.2.0 (2025-07-23)



## 1.1.14 (2025-06-24)



## 1.1.13 (2025-06-24)



## 1.1.12 (2025-06-05)



## 1.1.11 (2025-05-03)


### Bug Fixes

* enhance shouldInvalidate logic to include recordId for cache invalidation ([9a31d72](https://github.com/hizzle-co/hizzle/commit/9a31d728ebb21e91b6e9d3a40d42d16bd9b1b70d))



## 1.1.10 (2025-04-27)



## 1.1.9 (2025-04-25)



## 1.1.8 (2025-04-25)



## 1.1.7 (2025-04-24)



## 1.1.6 (2025-04-19)


### Bug Fixes

* ensure getCollectionRecordEdits returns an empty object for undefined edits ([c09cd83](https://github.com/hizzle-co/hizzle/commit/c09cd83279898f09a2ee16188b3725f7e9f5993a))
* extend editCollectionRecord options to include isCached parameter ([f767014](https://github.com/hizzle-co/hizzle/commit/f767014203ff3078b4d86848502ef4fc46e3549f))


### Features

* add bulk update functionality for collection records with a user-friendly edit form and modal interface ([2bff479](https://github.com/hizzle-co/hizzle/commit/2bff479368f5f6ebc21402be0b86237da971430b))
* add EditRecordForm component and enhance store-ui styles ([d903be0](https://github.com/hizzle-co/hizzle/commit/d903be02f0c152e5a7cfcdefa49e675ecbab017d))
* add invalidation for collection record overview resolution in remote actions ([d867adb](https://github.com/hizzle-co/hizzle/commit/d867adb1c568aa8f212c513c85feb977db3bc959))
* add isSaving and savingError properties to RecordResolution interface ([cbe2b3a](https://github.com/hizzle-co/hizzle/commit/cbe2b3a595db12d07ee1a522af1a2ee64285b7e5))
* add selection management for collection records with toggle actions and query state updates ([1c539af](https://github.com/hizzle-co/hizzle/commit/1c539af2b2e94494346e5e505d0ede337cee3f23))
* enhance record viewing experience with new Tabs component and improved layout for titles and actions ([dc358ce](https://github.com/hizzle-co/hizzle/commit/dc358ce4ebfc84ea06e8f10a8224915883ed2872))
* enhance table component with pagination, sorting, and loading states; improve styling and add empty message support ([8b29e0d](https://github.com/hizzle-co/hizzle/commit/8b29e0d6c80fc8f4d9ffbb9efb9ed9015ef93f29))
* implement batch action handling for collection records with cache invalidation support ([519c3ac](https://github.com/hizzle-co/hizzle/commit/519c3ac27b04a2f110e4cb3997423845194bea30))
* implement bulk delete functionality for collection records with user confirmation modal ([b4f6f0a](https://github.com/hizzle-co/hizzle/commit/b4f6f0ab1d9d6572235318e58cefa3252f662b72))
* implement collection record overview functionality with new action, reducer, and selector ([4793c47](https://github.com/hizzle-co/hizzle/commit/4793c47eb7170a4a84ee01aaa032f167cc8e27dd))
* implement remote actions handling in the store with new selectors, actions, and reducer integration ([dbb989d](https://github.com/hizzle-co/hizzle/commit/dbb989d1614783641a8c71f323de9f0c88255011))
* update selection management for collection records to use a boolean map for selected state and refactor related actions and reducers ([b8b4110](https://github.com/hizzle-co/hizzle/commit/b8b4110403c51de72599f188c0fd35dda506bcc6))



## 1.1.5 (2025-04-07)



## 0.0.3 (2023-06-16)





## [1.3.8](https://github.com/hizzle-co/hizzle/compare/@hizzlewp/store@0.0.2...@hizzlewp/store@1.3.8) (2026-02-23)



## 1.4.7 (2026-01-30)


### Features

* **types:** add StoreConfig and ThunkArgs types ([be09e8e](https://github.com/hizzle-co/hizzle/commit/be09e8e9d607d7c0b5168de427823d8f64779d7c))



## 1.4.6 (2026-01-28)



## 1.4.5 (2026-01-09)



## 1.4.4 (2025-12-17)



## 1.4.3 (2025-12-09)



## 1.4.2 (2025-11-17)



## 1.4.1 (2025-11-17)



# 1.4.0 (2025-11-06)



# 1.3.0 (2025-11-05)



## 1.2.2 (2025-10-06)



## 1.2.1 (2025-09-23)


### Bug Fixes

* **deps:** update dependency uuid to v13 ([#148](https://github.com/hizzle-co/hizzle/issues/148)) ([3e716bc](https://github.com/hizzle-co/hizzle/commit/3e716bc3b54f65991d01cdad21ce15aa1ad1d81b))


### Features

* **types:** add SavedFilter type and defaultFilters to CollectionConfig ([79ae47b](https://github.com/hizzle-co/hizzle/commit/79ae47bf5e1e8f44e98e24f2e4f0b41687f9e8dc))



# 1.2.0 (2025-07-23)



## 1.1.14 (2025-06-24)



## 1.1.13 (2025-06-24)



## 1.1.12 (2025-06-05)



## 1.1.11 (2025-05-03)


### Bug Fixes

* enhance shouldInvalidate logic to include recordId for cache invalidation ([9a31d72](https://github.com/hizzle-co/hizzle/commit/9a31d728ebb21e91b6e9d3a40d42d16bd9b1b70d))



## 1.1.10 (2025-04-27)



## 1.1.9 (2025-04-25)



## 1.1.8 (2025-04-25)



## 1.1.7 (2025-04-24)



## 1.1.6 (2025-04-19)


### Bug Fixes

* ensure getCollectionRecordEdits returns an empty object for undefined edits ([c09cd83](https://github.com/hizzle-co/hizzle/commit/c09cd83279898f09a2ee16188b3725f7e9f5993a))
* extend editCollectionRecord options to include isCached parameter ([f767014](https://github.com/hizzle-co/hizzle/commit/f767014203ff3078b4d86848502ef4fc46e3549f))


### Features

* add bulk update functionality for collection records with a user-friendly edit form and modal interface ([2bff479](https://github.com/hizzle-co/hizzle/commit/2bff479368f5f6ebc21402be0b86237da971430b))
* add EditRecordForm component and enhance store-ui styles ([d903be0](https://github.com/hizzle-co/hizzle/commit/d903be02f0c152e5a7cfcdefa49e675ecbab017d))
* add invalidation for collection record overview resolution in remote actions ([d867adb](https://github.com/hizzle-co/hizzle/commit/d867adb1c568aa8f212c513c85feb977db3bc959))
* add isSaving and savingError properties to RecordResolution interface ([cbe2b3a](https://github.com/hizzle-co/hizzle/commit/cbe2b3a595db12d07ee1a522af1a2ee64285b7e5))
* add selection management for collection records with toggle actions and query state updates ([1c539af](https://github.com/hizzle-co/hizzle/commit/1c539af2b2e94494346e5e505d0ede337cee3f23))
* enhance record viewing experience with new Tabs component and improved layout for titles and actions ([dc358ce](https://github.com/hizzle-co/hizzle/commit/dc358ce4ebfc84ea06e8f10a8224915883ed2872))
* enhance table component with pagination, sorting, and loading states; improve styling and add empty message support ([8b29e0d](https://github.com/hizzle-co/hizzle/commit/8b29e0d6c80fc8f4d9ffbb9efb9ed9015ef93f29))
* implement batch action handling for collection records with cache invalidation support ([519c3ac](https://github.com/hizzle-co/hizzle/commit/519c3ac27b04a2f110e4cb3997423845194bea30))
* implement bulk delete functionality for collection records with user confirmation modal ([b4f6f0a](https://github.com/hizzle-co/hizzle/commit/b4f6f0ab1d9d6572235318e58cefa3252f662b72))
* implement collection record overview functionality with new action, reducer, and selector ([4793c47](https://github.com/hizzle-co/hizzle/commit/4793c47eb7170a4a84ee01aaa032f167cc8e27dd))
* implement remote actions handling in the store with new selectors, actions, and reducer integration ([dbb989d](https://github.com/hizzle-co/hizzle/commit/dbb989d1614783641a8c71f323de9f0c88255011))
* update selection management for collection records to use a boolean map for selected state and refactor related actions and reducers ([b8b4110](https://github.com/hizzle-co/hizzle/commit/b8b4110403c51de72599f188c0fd35dda506bcc6))



## 1.1.5 (2025-04-07)



## 0.0.3 (2023-06-16)





## [1.3.7](https://github.com/hizzle-co/hizzle/compare/@hizzlewp/store@0.0.2...@hizzlewp/store@1.3.7) (2026-01-30)


### Features

* **types:** add StoreConfig and ThunkArgs types ([be09e8e](https://github.com/hizzle-co/hizzle/commit/be09e8e9d607d7c0b5168de427823d8f64779d7c))



## 1.4.6 (2026-01-28)



## 1.4.5 (2026-01-09)



## 1.4.4 (2025-12-17)



## 1.4.3 (2025-12-09)



## 1.4.2 (2025-11-17)



## 1.4.1 (2025-11-17)



# 1.4.0 (2025-11-06)



# 1.3.0 (2025-11-05)



## 1.2.2 (2025-10-06)



## 1.2.1 (2025-09-23)


### Bug Fixes

* **deps:** update dependency uuid to v13 ([#148](https://github.com/hizzle-co/hizzle/issues/148)) ([3e716bc](https://github.com/hizzle-co/hizzle/commit/3e716bc3b54f65991d01cdad21ce15aa1ad1d81b))


### Features

* **types:** add SavedFilter type and defaultFilters to CollectionConfig ([79ae47b](https://github.com/hizzle-co/hizzle/commit/79ae47bf5e1e8f44e98e24f2e4f0b41687f9e8dc))



# 1.2.0 (2025-07-23)



## 1.1.14 (2025-06-24)



## 1.1.13 (2025-06-24)



## 1.1.12 (2025-06-05)



## 1.1.11 (2025-05-03)


### Bug Fixes

* enhance shouldInvalidate logic to include recordId for cache invalidation ([9a31d72](https://github.com/hizzle-co/hizzle/commit/9a31d728ebb21e91b6e9d3a40d42d16bd9b1b70d))



## 1.1.10 (2025-04-27)



## 1.1.9 (2025-04-25)



## 1.1.8 (2025-04-25)



## 1.1.7 (2025-04-24)



## 1.1.6 (2025-04-19)


### Bug Fixes

* ensure getCollectionRecordEdits returns an empty object for undefined edits ([c09cd83](https://github.com/hizzle-co/hizzle/commit/c09cd83279898f09a2ee16188b3725f7e9f5993a))
* extend editCollectionRecord options to include isCached parameter ([f767014](https://github.com/hizzle-co/hizzle/commit/f767014203ff3078b4d86848502ef4fc46e3549f))


### Features

* add bulk update functionality for collection records with a user-friendly edit form and modal interface ([2bff479](https://github.com/hizzle-co/hizzle/commit/2bff479368f5f6ebc21402be0b86237da971430b))
* add EditRecordForm component and enhance store-ui styles ([d903be0](https://github.com/hizzle-co/hizzle/commit/d903be02f0c152e5a7cfcdefa49e675ecbab017d))
* add invalidation for collection record overview resolution in remote actions ([d867adb](https://github.com/hizzle-co/hizzle/commit/d867adb1c568aa8f212c513c85feb977db3bc959))
* add isSaving and savingError properties to RecordResolution interface ([cbe2b3a](https://github.com/hizzle-co/hizzle/commit/cbe2b3a595db12d07ee1a522af1a2ee64285b7e5))
* add selection management for collection records with toggle actions and query state updates ([1c539af](https://github.com/hizzle-co/hizzle/commit/1c539af2b2e94494346e5e505d0ede337cee3f23))
* enhance record viewing experience with new Tabs component and improved layout for titles and actions ([dc358ce](https://github.com/hizzle-co/hizzle/commit/dc358ce4ebfc84ea06e8f10a8224915883ed2872))
* enhance table component with pagination, sorting, and loading states; improve styling and add empty message support ([8b29e0d](https://github.com/hizzle-co/hizzle/commit/8b29e0d6c80fc8f4d9ffbb9efb9ed9015ef93f29))
* implement batch action handling for collection records with cache invalidation support ([519c3ac](https://github.com/hizzle-co/hizzle/commit/519c3ac27b04a2f110e4cb3997423845194bea30))
* implement bulk delete functionality for collection records with user confirmation modal ([b4f6f0a](https://github.com/hizzle-co/hizzle/commit/b4f6f0ab1d9d6572235318e58cefa3252f662b72))
* implement collection record overview functionality with new action, reducer, and selector ([4793c47](https://github.com/hizzle-co/hizzle/commit/4793c47eb7170a4a84ee01aaa032f167cc8e27dd))
* implement remote actions handling in the store with new selectors, actions, and reducer integration ([dbb989d](https://github.com/hizzle-co/hizzle/commit/dbb989d1614783641a8c71f323de9f0c88255011))
* update selection management for collection records to use a boolean map for selected state and refactor related actions and reducers ([b8b4110](https://github.com/hizzle-co/hizzle/commit/b8b4110403c51de72599f188c0fd35dda506bcc6))



## 1.1.5 (2025-04-07)



## 0.0.3 (2023-06-16)





## [1.3.6](https://github.com/hizzle-co/hizzle/compare/@hizzlewp/store@0.0.2...@hizzlewp/store@1.3.6) (2026-01-28)



## 1.4.5 (2026-01-09)



## 1.4.4 (2025-12-17)



## 1.4.3 (2025-12-09)



## 1.4.2 (2025-11-17)



## 1.4.1 (2025-11-17)



# 1.4.0 (2025-11-06)



# 1.3.0 (2025-11-05)



## 1.2.2 (2025-10-06)



## 1.2.1 (2025-09-23)


### Bug Fixes

* **deps:** update dependency uuid to v13 ([#148](https://github.com/hizzle-co/hizzle/issues/148)) ([3e716bc](https://github.com/hizzle-co/hizzle/commit/3e716bc3b54f65991d01cdad21ce15aa1ad1d81b))


### Features

* **types:** add SavedFilter type and defaultFilters to CollectionConfig ([79ae47b](https://github.com/hizzle-co/hizzle/commit/79ae47bf5e1e8f44e98e24f2e4f0b41687f9e8dc))



# 1.2.0 (2025-07-23)



## 1.1.14 (2025-06-24)



## 1.1.13 (2025-06-24)



## 1.1.12 (2025-06-05)



## 1.1.11 (2025-05-03)


### Bug Fixes

* enhance shouldInvalidate logic to include recordId for cache invalidation ([9a31d72](https://github.com/hizzle-co/hizzle/commit/9a31d728ebb21e91b6e9d3a40d42d16bd9b1b70d))



## 1.1.10 (2025-04-27)



## 1.1.9 (2025-04-25)



## 1.1.8 (2025-04-25)



## 1.1.7 (2025-04-24)



## 1.1.6 (2025-04-19)


### Bug Fixes

* ensure getCollectionRecordEdits returns an empty object for undefined edits ([c09cd83](https://github.com/hizzle-co/hizzle/commit/c09cd83279898f09a2ee16188b3725f7e9f5993a))
* extend editCollectionRecord options to include isCached parameter ([f767014](https://github.com/hizzle-co/hizzle/commit/f767014203ff3078b4d86848502ef4fc46e3549f))


### Features

* add bulk update functionality for collection records with a user-friendly edit form and modal interface ([2bff479](https://github.com/hizzle-co/hizzle/commit/2bff479368f5f6ebc21402be0b86237da971430b))
* add EditRecordForm component and enhance store-ui styles ([d903be0](https://github.com/hizzle-co/hizzle/commit/d903be02f0c152e5a7cfcdefa49e675ecbab017d))
* add invalidation for collection record overview resolution in remote actions ([d867adb](https://github.com/hizzle-co/hizzle/commit/d867adb1c568aa8f212c513c85feb977db3bc959))
* add isSaving and savingError properties to RecordResolution interface ([cbe2b3a](https://github.com/hizzle-co/hizzle/commit/cbe2b3a595db12d07ee1a522af1a2ee64285b7e5))
* add selection management for collection records with toggle actions and query state updates ([1c539af](https://github.com/hizzle-co/hizzle/commit/1c539af2b2e94494346e5e505d0ede337cee3f23))
* enhance record viewing experience with new Tabs component and improved layout for titles and actions ([dc358ce](https://github.com/hizzle-co/hizzle/commit/dc358ce4ebfc84ea06e8f10a8224915883ed2872))
* enhance table component with pagination, sorting, and loading states; improve styling and add empty message support ([8b29e0d](https://github.com/hizzle-co/hizzle/commit/8b29e0d6c80fc8f4d9ffbb9efb9ed9015ef93f29))
* implement batch action handling for collection records with cache invalidation support ([519c3ac](https://github.com/hizzle-co/hizzle/commit/519c3ac27b04a2f110e4cb3997423845194bea30))
* implement bulk delete functionality for collection records with user confirmation modal ([b4f6f0a](https://github.com/hizzle-co/hizzle/commit/b4f6f0ab1d9d6572235318e58cefa3252f662b72))
* implement collection record overview functionality with new action, reducer, and selector ([4793c47](https://github.com/hizzle-co/hizzle/commit/4793c47eb7170a4a84ee01aaa032f167cc8e27dd))
* implement remote actions handling in the store with new selectors, actions, and reducer integration ([dbb989d](https://github.com/hizzle-co/hizzle/commit/dbb989d1614783641a8c71f323de9f0c88255011))
* update selection management for collection records to use a boolean map for selected state and refactor related actions and reducers ([b8b4110](https://github.com/hizzle-co/hizzle/commit/b8b4110403c51de72599f188c0fd35dda506bcc6))



## 1.1.5 (2025-04-07)



## 0.0.3 (2023-06-16)





## [1.3.5](https://github.com/hizzle-co/hizzle/compare/@hizzlewp/store@0.0.2...@hizzlewp/store@1.3.5) (2026-01-09)



## 1.4.4 (2025-12-17)



## 1.4.3 (2025-12-09)



## 1.4.2 (2025-11-17)



## 1.4.1 (2025-11-17)



# 1.4.0 (2025-11-06)



# 1.3.0 (2025-11-05)



## 1.2.2 (2025-10-06)



## 1.2.1 (2025-09-23)


### Bug Fixes

* **deps:** update dependency uuid to v13 ([#148](https://github.com/hizzle-co/hizzle/issues/148)) ([3e716bc](https://github.com/hizzle-co/hizzle/commit/3e716bc3b54f65991d01cdad21ce15aa1ad1d81b))


### Features

* **types:** add SavedFilter type and defaultFilters to CollectionConfig ([79ae47b](https://github.com/hizzle-co/hizzle/commit/79ae47bf5e1e8f44e98e24f2e4f0b41687f9e8dc))



# 1.2.0 (2025-07-23)



## 1.1.14 (2025-06-24)



## 1.1.13 (2025-06-24)



## 1.1.12 (2025-06-05)



## 1.1.11 (2025-05-03)


### Bug Fixes

* enhance shouldInvalidate logic to include recordId for cache invalidation ([9a31d72](https://github.com/hizzle-co/hizzle/commit/9a31d728ebb21e91b6e9d3a40d42d16bd9b1b70d))



## 1.1.10 (2025-04-27)



## 1.1.9 (2025-04-25)



## 1.1.8 (2025-04-25)



## 1.1.7 (2025-04-24)



## 1.1.6 (2025-04-19)


### Bug Fixes

* ensure getCollectionRecordEdits returns an empty object for undefined edits ([c09cd83](https://github.com/hizzle-co/hizzle/commit/c09cd83279898f09a2ee16188b3725f7e9f5993a))
* extend editCollectionRecord options to include isCached parameter ([f767014](https://github.com/hizzle-co/hizzle/commit/f767014203ff3078b4d86848502ef4fc46e3549f))


### Features

* add bulk update functionality for collection records with a user-friendly edit form and modal interface ([2bff479](https://github.com/hizzle-co/hizzle/commit/2bff479368f5f6ebc21402be0b86237da971430b))
* add EditRecordForm component and enhance store-ui styles ([d903be0](https://github.com/hizzle-co/hizzle/commit/d903be02f0c152e5a7cfcdefa49e675ecbab017d))
* add invalidation for collection record overview resolution in remote actions ([d867adb](https://github.com/hizzle-co/hizzle/commit/d867adb1c568aa8f212c513c85feb977db3bc959))
* add isSaving and savingError properties to RecordResolution interface ([cbe2b3a](https://github.com/hizzle-co/hizzle/commit/cbe2b3a595db12d07ee1a522af1a2ee64285b7e5))
* add selection management for collection records with toggle actions and query state updates ([1c539af](https://github.com/hizzle-co/hizzle/commit/1c539af2b2e94494346e5e505d0ede337cee3f23))
* enhance record viewing experience with new Tabs component and improved layout for titles and actions ([dc358ce](https://github.com/hizzle-co/hizzle/commit/dc358ce4ebfc84ea06e8f10a8224915883ed2872))
* enhance table component with pagination, sorting, and loading states; improve styling and add empty message support ([8b29e0d](https://github.com/hizzle-co/hizzle/commit/8b29e0d6c80fc8f4d9ffbb9efb9ed9015ef93f29))
* implement batch action handling for collection records with cache invalidation support ([519c3ac](https://github.com/hizzle-co/hizzle/commit/519c3ac27b04a2f110e4cb3997423845194bea30))
* implement bulk delete functionality for collection records with user confirmation modal ([b4f6f0a](https://github.com/hizzle-co/hizzle/commit/b4f6f0ab1d9d6572235318e58cefa3252f662b72))
* implement collection record overview functionality with new action, reducer, and selector ([4793c47](https://github.com/hizzle-co/hizzle/commit/4793c47eb7170a4a84ee01aaa032f167cc8e27dd))
* implement remote actions handling in the store with new selectors, actions, and reducer integration ([dbb989d](https://github.com/hizzle-co/hizzle/commit/dbb989d1614783641a8c71f323de9f0c88255011))
* update selection management for collection records to use a boolean map for selected state and refactor related actions and reducers ([b8b4110](https://github.com/hizzle-co/hizzle/commit/b8b4110403c51de72599f188c0fd35dda506bcc6))



## 1.1.5 (2025-04-07)



## 0.0.3 (2023-06-16)





## [1.3.4](https://github.com/hizzle-co/hizzle/compare/@hizzlewp/store@0.0.2...@hizzlewp/store@1.3.4) (2025-12-17)



## 1.4.3 (2025-12-09)



## 1.4.2 (2025-11-17)



## 1.4.1 (2025-11-17)



# 1.4.0 (2025-11-06)



# 1.3.0 (2025-11-05)



## 1.2.2 (2025-10-06)



## 1.2.1 (2025-09-23)


### Bug Fixes

* **deps:** update dependency uuid to v13 ([#148](https://github.com/hizzle-co/hizzle/issues/148)) ([3e716bc](https://github.com/hizzle-co/hizzle/commit/3e716bc3b54f65991d01cdad21ce15aa1ad1d81b))


### Features

* **types:** add SavedFilter type and defaultFilters to CollectionConfig ([79ae47b](https://github.com/hizzle-co/hizzle/commit/79ae47bf5e1e8f44e98e24f2e4f0b41687f9e8dc))



# 1.2.0 (2025-07-23)



## 1.1.14 (2025-06-24)



## 1.1.13 (2025-06-24)



## 1.1.12 (2025-06-05)



## 1.1.11 (2025-05-03)


### Bug Fixes

* enhance shouldInvalidate logic to include recordId for cache invalidation ([9a31d72](https://github.com/hizzle-co/hizzle/commit/9a31d728ebb21e91b6e9d3a40d42d16bd9b1b70d))



## 1.1.10 (2025-04-27)



## 1.1.9 (2025-04-25)



## 1.1.8 (2025-04-25)



## 1.1.7 (2025-04-24)



## 1.1.6 (2025-04-19)


### Bug Fixes

* ensure getCollectionRecordEdits returns an empty object for undefined edits ([c09cd83](https://github.com/hizzle-co/hizzle/commit/c09cd83279898f09a2ee16188b3725f7e9f5993a))
* extend editCollectionRecord options to include isCached parameter ([f767014](https://github.com/hizzle-co/hizzle/commit/f767014203ff3078b4d86848502ef4fc46e3549f))


### Features

* add bulk update functionality for collection records with a user-friendly edit form and modal interface ([2bff479](https://github.com/hizzle-co/hizzle/commit/2bff479368f5f6ebc21402be0b86237da971430b))
* add EditRecordForm component and enhance store-ui styles ([d903be0](https://github.com/hizzle-co/hizzle/commit/d903be02f0c152e5a7cfcdefa49e675ecbab017d))
* add invalidation for collection record overview resolution in remote actions ([d867adb](https://github.com/hizzle-co/hizzle/commit/d867adb1c568aa8f212c513c85feb977db3bc959))
* add isSaving and savingError properties to RecordResolution interface ([cbe2b3a](https://github.com/hizzle-co/hizzle/commit/cbe2b3a595db12d07ee1a522af1a2ee64285b7e5))
* add selection management for collection records with toggle actions and query state updates ([1c539af](https://github.com/hizzle-co/hizzle/commit/1c539af2b2e94494346e5e505d0ede337cee3f23))
* enhance record viewing experience with new Tabs component and improved layout for titles and actions ([dc358ce](https://github.com/hizzle-co/hizzle/commit/dc358ce4ebfc84ea06e8f10a8224915883ed2872))
* enhance table component with pagination, sorting, and loading states; improve styling and add empty message support ([8b29e0d](https://github.com/hizzle-co/hizzle/commit/8b29e0d6c80fc8f4d9ffbb9efb9ed9015ef93f29))
* implement batch action handling for collection records with cache invalidation support ([519c3ac](https://github.com/hizzle-co/hizzle/commit/519c3ac27b04a2f110e4cb3997423845194bea30))
* implement bulk delete functionality for collection records with user confirmation modal ([b4f6f0a](https://github.com/hizzle-co/hizzle/commit/b4f6f0ab1d9d6572235318e58cefa3252f662b72))
* implement collection record overview functionality with new action, reducer, and selector ([4793c47](https://github.com/hizzle-co/hizzle/commit/4793c47eb7170a4a84ee01aaa032f167cc8e27dd))
* implement remote actions handling in the store with new selectors, actions, and reducer integration ([dbb989d](https://github.com/hizzle-co/hizzle/commit/dbb989d1614783641a8c71f323de9f0c88255011))
* update selection management for collection records to use a boolean map for selected state and refactor related actions and reducers ([b8b4110](https://github.com/hizzle-co/hizzle/commit/b8b4110403c51de72599f188c0fd35dda506bcc6))



## 1.1.5 (2025-04-07)



## 0.0.3 (2023-06-16)





## [1.3.3](https://github.com/hizzle-co/hizzle/compare/@hizzlewp/store@0.0.2...@hizzlewp/store@1.3.3) (2025-12-09)



## 1.4.2 (2025-11-17)



## 1.4.1 (2025-11-17)



# 1.4.0 (2025-11-06)



# 1.3.0 (2025-11-05)



## 1.2.2 (2025-10-06)



## 1.2.1 (2025-09-23)


### Bug Fixes

* **deps:** update dependency uuid to v13 ([#148](https://github.com/hizzle-co/hizzle/issues/148)) ([3e716bc](https://github.com/hizzle-co/hizzle/commit/3e716bc3b54f65991d01cdad21ce15aa1ad1d81b))


### Features

* **types:** add SavedFilter type and defaultFilters to CollectionConfig ([79ae47b](https://github.com/hizzle-co/hizzle/commit/79ae47bf5e1e8f44e98e24f2e4f0b41687f9e8dc))



# 1.2.0 (2025-07-23)



## 1.1.14 (2025-06-24)



## 1.1.13 (2025-06-24)



## 1.1.12 (2025-06-05)



## 1.1.11 (2025-05-03)


### Bug Fixes

* enhance shouldInvalidate logic to include recordId for cache invalidation ([9a31d72](https://github.com/hizzle-co/hizzle/commit/9a31d728ebb21e91b6e9d3a40d42d16bd9b1b70d))



## 1.1.10 (2025-04-27)



## 1.1.9 (2025-04-25)



## 1.1.8 (2025-04-25)



## 1.1.7 (2025-04-24)



## 1.1.6 (2025-04-19)


### Bug Fixes

* ensure getCollectionRecordEdits returns an empty object for undefined edits ([c09cd83](https://github.com/hizzle-co/hizzle/commit/c09cd83279898f09a2ee16188b3725f7e9f5993a))
* extend editCollectionRecord options to include isCached parameter ([f767014](https://github.com/hizzle-co/hizzle/commit/f767014203ff3078b4d86848502ef4fc46e3549f))


### Features

* add bulk update functionality for collection records with a user-friendly edit form and modal interface ([2bff479](https://github.com/hizzle-co/hizzle/commit/2bff479368f5f6ebc21402be0b86237da971430b))
* add EditRecordForm component and enhance store-ui styles ([d903be0](https://github.com/hizzle-co/hizzle/commit/d903be02f0c152e5a7cfcdefa49e675ecbab017d))
* add invalidation for collection record overview resolution in remote actions ([d867adb](https://github.com/hizzle-co/hizzle/commit/d867adb1c568aa8f212c513c85feb977db3bc959))
* add isSaving and savingError properties to RecordResolution interface ([cbe2b3a](https://github.com/hizzle-co/hizzle/commit/cbe2b3a595db12d07ee1a522af1a2ee64285b7e5))
* add selection management for collection records with toggle actions and query state updates ([1c539af](https://github.com/hizzle-co/hizzle/commit/1c539af2b2e94494346e5e505d0ede337cee3f23))
* enhance record viewing experience with new Tabs component and improved layout for titles and actions ([dc358ce](https://github.com/hizzle-co/hizzle/commit/dc358ce4ebfc84ea06e8f10a8224915883ed2872))
* enhance table component with pagination, sorting, and loading states; improve styling and add empty message support ([8b29e0d](https://github.com/hizzle-co/hizzle/commit/8b29e0d6c80fc8f4d9ffbb9efb9ed9015ef93f29))
* implement batch action handling for collection records with cache invalidation support ([519c3ac](https://github.com/hizzle-co/hizzle/commit/519c3ac27b04a2f110e4cb3997423845194bea30))
* implement bulk delete functionality for collection records with user confirmation modal ([b4f6f0a](https://github.com/hizzle-co/hizzle/commit/b4f6f0ab1d9d6572235318e58cefa3252f662b72))
* implement collection record overview functionality with new action, reducer, and selector ([4793c47](https://github.com/hizzle-co/hizzle/commit/4793c47eb7170a4a84ee01aaa032f167cc8e27dd))
* implement remote actions handling in the store with new selectors, actions, and reducer integration ([dbb989d](https://github.com/hizzle-co/hizzle/commit/dbb989d1614783641a8c71f323de9f0c88255011))
* update selection management for collection records to use a boolean map for selected state and refactor related actions and reducers ([b8b4110](https://github.com/hizzle-co/hizzle/commit/b8b4110403c51de72599f188c0fd35dda506bcc6))



## 1.1.5 (2025-04-07)



## 0.0.3 (2023-06-16)





## [1.3.2](https://github.com/hizzle-co/hizzle/compare/@hizzlewp/store@0.0.2...@hizzlewp/store@1.3.2) (2025-11-17)



## 1.4.1 (2025-11-17)



# 1.4.0 (2025-11-06)



# 1.3.0 (2025-11-05)



## 1.2.2 (2025-10-06)



## 1.2.1 (2025-09-23)


### Bug Fixes

* **deps:** update dependency uuid to v13 ([#148](https://github.com/hizzle-co/hizzle/issues/148)) ([3e716bc](https://github.com/hizzle-co/hizzle/commit/3e716bc3b54f65991d01cdad21ce15aa1ad1d81b))


### Features

* **types:** add SavedFilter type and defaultFilters to CollectionConfig ([79ae47b](https://github.com/hizzle-co/hizzle/commit/79ae47bf5e1e8f44e98e24f2e4f0b41687f9e8dc))



# 1.2.0 (2025-07-23)



## 1.1.14 (2025-06-24)



## 1.1.13 (2025-06-24)



## 1.1.12 (2025-06-05)



## 1.1.11 (2025-05-03)


### Bug Fixes

* enhance shouldInvalidate logic to include recordId for cache invalidation ([9a31d72](https://github.com/hizzle-co/hizzle/commit/9a31d728ebb21e91b6e9d3a40d42d16bd9b1b70d))



## 1.1.10 (2025-04-27)



## 1.1.9 (2025-04-25)



## 1.1.8 (2025-04-25)



## 1.1.7 (2025-04-24)



## 1.1.6 (2025-04-19)


### Bug Fixes

* ensure getCollectionRecordEdits returns an empty object for undefined edits ([c09cd83](https://github.com/hizzle-co/hizzle/commit/c09cd83279898f09a2ee16188b3725f7e9f5993a))
* extend editCollectionRecord options to include isCached parameter ([f767014](https://github.com/hizzle-co/hizzle/commit/f767014203ff3078b4d86848502ef4fc46e3549f))


### Features

* add bulk update functionality for collection records with a user-friendly edit form and modal interface ([2bff479](https://github.com/hizzle-co/hizzle/commit/2bff479368f5f6ebc21402be0b86237da971430b))
* add EditRecordForm component and enhance store-ui styles ([d903be0](https://github.com/hizzle-co/hizzle/commit/d903be02f0c152e5a7cfcdefa49e675ecbab017d))
* add invalidation for collection record overview resolution in remote actions ([d867adb](https://github.com/hizzle-co/hizzle/commit/d867adb1c568aa8f212c513c85feb977db3bc959))
* add isSaving and savingError properties to RecordResolution interface ([cbe2b3a](https://github.com/hizzle-co/hizzle/commit/cbe2b3a595db12d07ee1a522af1a2ee64285b7e5))
* add selection management for collection records with toggle actions and query state updates ([1c539af](https://github.com/hizzle-co/hizzle/commit/1c539af2b2e94494346e5e505d0ede337cee3f23))
* enhance record viewing experience with new Tabs component and improved layout for titles and actions ([dc358ce](https://github.com/hizzle-co/hizzle/commit/dc358ce4ebfc84ea06e8f10a8224915883ed2872))
* enhance table component with pagination, sorting, and loading states; improve styling and add empty message support ([8b29e0d](https://github.com/hizzle-co/hizzle/commit/8b29e0d6c80fc8f4d9ffbb9efb9ed9015ef93f29))
* implement batch action handling for collection records with cache invalidation support ([519c3ac](https://github.com/hizzle-co/hizzle/commit/519c3ac27b04a2f110e4cb3997423845194bea30))
* implement bulk delete functionality for collection records with user confirmation modal ([b4f6f0a](https://github.com/hizzle-co/hizzle/commit/b4f6f0ab1d9d6572235318e58cefa3252f662b72))
* implement collection record overview functionality with new action, reducer, and selector ([4793c47](https://github.com/hizzle-co/hizzle/commit/4793c47eb7170a4a84ee01aaa032f167cc8e27dd))
* implement remote actions handling in the store with new selectors, actions, and reducer integration ([dbb989d](https://github.com/hizzle-co/hizzle/commit/dbb989d1614783641a8c71f323de9f0c88255011))
* update selection management for collection records to use a boolean map for selected state and refactor related actions and reducers ([b8b4110](https://github.com/hizzle-co/hizzle/commit/b8b4110403c51de72599f188c0fd35dda506bcc6))



## 1.1.5 (2025-04-07)



## 0.0.3 (2023-06-16)





## [1.3.1](https://github.com/hizzle-co/hizzle/compare/@hizzlewp/store@0.0.2...@hizzlewp/store@1.3.1) (2025-11-17)



# 1.4.0 (2025-11-06)



# 1.3.0 (2025-11-05)



## 1.2.2 (2025-10-06)



## 1.2.1 (2025-09-23)


### Bug Fixes

* **deps:** update dependency uuid to v13 ([#148](https://github.com/hizzle-co/hizzle/issues/148)) ([3e716bc](https://github.com/hizzle-co/hizzle/commit/3e716bc3b54f65991d01cdad21ce15aa1ad1d81b))


### Features

* **types:** add SavedFilter type and defaultFilters to CollectionConfig ([79ae47b](https://github.com/hizzle-co/hizzle/commit/79ae47bf5e1e8f44e98e24f2e4f0b41687f9e8dc))



# 1.2.0 (2025-07-23)



## 1.1.14 (2025-06-24)



## 1.1.13 (2025-06-24)



## 1.1.12 (2025-06-05)



## 1.1.11 (2025-05-03)


### Bug Fixes

* enhance shouldInvalidate logic to include recordId for cache invalidation ([9a31d72](https://github.com/hizzle-co/hizzle/commit/9a31d728ebb21e91b6e9d3a40d42d16bd9b1b70d))



## 1.1.10 (2025-04-27)



## 1.1.9 (2025-04-25)



## 1.1.8 (2025-04-25)



## 1.1.7 (2025-04-24)



## 1.1.6 (2025-04-19)


### Bug Fixes

* ensure getCollectionRecordEdits returns an empty object for undefined edits ([c09cd83](https://github.com/hizzle-co/hizzle/commit/c09cd83279898f09a2ee16188b3725f7e9f5993a))
* extend editCollectionRecord options to include isCached parameter ([f767014](https://github.com/hizzle-co/hizzle/commit/f767014203ff3078b4d86848502ef4fc46e3549f))


### Features

* add bulk update functionality for collection records with a user-friendly edit form and modal interface ([2bff479](https://github.com/hizzle-co/hizzle/commit/2bff479368f5f6ebc21402be0b86237da971430b))
* add EditRecordForm component and enhance store-ui styles ([d903be0](https://github.com/hizzle-co/hizzle/commit/d903be02f0c152e5a7cfcdefa49e675ecbab017d))
* add invalidation for collection record overview resolution in remote actions ([d867adb](https://github.com/hizzle-co/hizzle/commit/d867adb1c568aa8f212c513c85feb977db3bc959))
* add isSaving and savingError properties to RecordResolution interface ([cbe2b3a](https://github.com/hizzle-co/hizzle/commit/cbe2b3a595db12d07ee1a522af1a2ee64285b7e5))
* add selection management for collection records with toggle actions and query state updates ([1c539af](https://github.com/hizzle-co/hizzle/commit/1c539af2b2e94494346e5e505d0ede337cee3f23))
* enhance record viewing experience with new Tabs component and improved layout for titles and actions ([dc358ce](https://github.com/hizzle-co/hizzle/commit/dc358ce4ebfc84ea06e8f10a8224915883ed2872))
* enhance table component with pagination, sorting, and loading states; improve styling and add empty message support ([8b29e0d](https://github.com/hizzle-co/hizzle/commit/8b29e0d6c80fc8f4d9ffbb9efb9ed9015ef93f29))
* implement batch action handling for collection records with cache invalidation support ([519c3ac](https://github.com/hizzle-co/hizzle/commit/519c3ac27b04a2f110e4cb3997423845194bea30))
* implement bulk delete functionality for collection records with user confirmation modal ([b4f6f0a](https://github.com/hizzle-co/hizzle/commit/b4f6f0ab1d9d6572235318e58cefa3252f662b72))
* implement collection record overview functionality with new action, reducer, and selector ([4793c47](https://github.com/hizzle-co/hizzle/commit/4793c47eb7170a4a84ee01aaa032f167cc8e27dd))
* implement remote actions handling in the store with new selectors, actions, and reducer integration ([dbb989d](https://github.com/hizzle-co/hizzle/commit/dbb989d1614783641a8c71f323de9f0c88255011))
* update selection management for collection records to use a boolean map for selected state and refactor related actions and reducers ([b8b4110](https://github.com/hizzle-co/hizzle/commit/b8b4110403c51de72599f188c0fd35dda506bcc6))



## 1.1.5 (2025-04-07)



## 0.0.3 (2023-06-16)





# [1.3.0](https://github.com/hizzle-co/hizzle/compare/@hizzlewp/store@0.0.2...@hizzlewp/store@1.3.0) (2025-11-06)



# 1.3.0 (2025-11-05)



## 1.2.2 (2025-10-06)



## 1.2.1 (2025-09-23)


### Bug Fixes

* **deps:** update dependency uuid to v13 ([#148](https://github.com/hizzle-co/hizzle/issues/148)) ([3e716bc](https://github.com/hizzle-co/hizzle/commit/3e716bc3b54f65991d01cdad21ce15aa1ad1d81b))


### Features

* **types:** add SavedFilter type and defaultFilters to CollectionConfig ([79ae47b](https://github.com/hizzle-co/hizzle/commit/79ae47bf5e1e8f44e98e24f2e4f0b41687f9e8dc))



# 1.2.0 (2025-07-23)



## 1.1.14 (2025-06-24)



## 1.1.13 (2025-06-24)



## 1.1.12 (2025-06-05)



## 1.1.11 (2025-05-03)


### Bug Fixes

* enhance shouldInvalidate logic to include recordId for cache invalidation ([9a31d72](https://github.com/hizzle-co/hizzle/commit/9a31d728ebb21e91b6e9d3a40d42d16bd9b1b70d))



## 1.1.10 (2025-04-27)



## 1.1.9 (2025-04-25)



## 1.1.8 (2025-04-25)



## 1.1.7 (2025-04-24)



## 1.1.6 (2025-04-19)


### Bug Fixes

* ensure getCollectionRecordEdits returns an empty object for undefined edits ([c09cd83](https://github.com/hizzle-co/hizzle/commit/c09cd83279898f09a2ee16188b3725f7e9f5993a))
* extend editCollectionRecord options to include isCached parameter ([f767014](https://github.com/hizzle-co/hizzle/commit/f767014203ff3078b4d86848502ef4fc46e3549f))


### Features

* add bulk update functionality for collection records with a user-friendly edit form and modal interface ([2bff479](https://github.com/hizzle-co/hizzle/commit/2bff479368f5f6ebc21402be0b86237da971430b))
* add EditRecordForm component and enhance store-ui styles ([d903be0](https://github.com/hizzle-co/hizzle/commit/d903be02f0c152e5a7cfcdefa49e675ecbab017d))
* add invalidation for collection record overview resolution in remote actions ([d867adb](https://github.com/hizzle-co/hizzle/commit/d867adb1c568aa8f212c513c85feb977db3bc959))
* add isSaving and savingError properties to RecordResolution interface ([cbe2b3a](https://github.com/hizzle-co/hizzle/commit/cbe2b3a595db12d07ee1a522af1a2ee64285b7e5))
* add selection management for collection records with toggle actions and query state updates ([1c539af](https://github.com/hizzle-co/hizzle/commit/1c539af2b2e94494346e5e505d0ede337cee3f23))
* enhance record viewing experience with new Tabs component and improved layout for titles and actions ([dc358ce](https://github.com/hizzle-co/hizzle/commit/dc358ce4ebfc84ea06e8f10a8224915883ed2872))
* enhance table component with pagination, sorting, and loading states; improve styling and add empty message support ([8b29e0d](https://github.com/hizzle-co/hizzle/commit/8b29e0d6c80fc8f4d9ffbb9efb9ed9015ef93f29))
* implement batch action handling for collection records with cache invalidation support ([519c3ac](https://github.com/hizzle-co/hizzle/commit/519c3ac27b04a2f110e4cb3997423845194bea30))
* implement bulk delete functionality for collection records with user confirmation modal ([b4f6f0a](https://github.com/hizzle-co/hizzle/commit/b4f6f0ab1d9d6572235318e58cefa3252f662b72))
* implement collection record overview functionality with new action, reducer, and selector ([4793c47](https://github.com/hizzle-co/hizzle/commit/4793c47eb7170a4a84ee01aaa032f167cc8e27dd))
* implement remote actions handling in the store with new selectors, actions, and reducer integration ([dbb989d](https://github.com/hizzle-co/hizzle/commit/dbb989d1614783641a8c71f323de9f0c88255011))
* update selection management for collection records to use a boolean map for selected state and refactor related actions and reducers ([b8b4110](https://github.com/hizzle-co/hizzle/commit/b8b4110403c51de72599f188c0fd35dda506bcc6))



## 1.1.5 (2025-04-07)



## 0.0.3 (2023-06-16)





# [1.2.0](https://github.com/hizzle-co/hizzle/compare/@hizzlewp/store@0.0.2...@hizzlewp/store@1.2.0) (2025-11-05)



## 1.2.2 (2025-10-06)



## 1.2.1 (2025-09-23)


### Bug Fixes

* **deps:** update dependency uuid to v13 ([#148](https://github.com/hizzle-co/hizzle/issues/148)) ([3e716bc](https://github.com/hizzle-co/hizzle/commit/3e716bc3b54f65991d01cdad21ce15aa1ad1d81b))


### Features

* **types:** add SavedFilter type and defaultFilters to CollectionConfig ([79ae47b](https://github.com/hizzle-co/hizzle/commit/79ae47bf5e1e8f44e98e24f2e4f0b41687f9e8dc))



# 1.2.0 (2025-07-23)



## 1.1.14 (2025-06-24)



## 1.1.13 (2025-06-24)



## 1.1.12 (2025-06-05)



## 1.1.11 (2025-05-03)


### Bug Fixes

* enhance shouldInvalidate logic to include recordId for cache invalidation ([9a31d72](https://github.com/hizzle-co/hizzle/commit/9a31d728ebb21e91b6e9d3a40d42d16bd9b1b70d))



## 1.1.10 (2025-04-27)



## 1.1.9 (2025-04-25)



## 1.1.8 (2025-04-25)



## 1.1.7 (2025-04-24)



## 1.1.6 (2025-04-19)


### Bug Fixes

* ensure getCollectionRecordEdits returns an empty object for undefined edits ([c09cd83](https://github.com/hizzle-co/hizzle/commit/c09cd83279898f09a2ee16188b3725f7e9f5993a))
* extend editCollectionRecord options to include isCached parameter ([f767014](https://github.com/hizzle-co/hizzle/commit/f767014203ff3078b4d86848502ef4fc46e3549f))


### Features

* add bulk update functionality for collection records with a user-friendly edit form and modal interface ([2bff479](https://github.com/hizzle-co/hizzle/commit/2bff479368f5f6ebc21402be0b86237da971430b))
* add EditRecordForm component and enhance store-ui styles ([d903be0](https://github.com/hizzle-co/hizzle/commit/d903be02f0c152e5a7cfcdefa49e675ecbab017d))
* add invalidation for collection record overview resolution in remote actions ([d867adb](https://github.com/hizzle-co/hizzle/commit/d867adb1c568aa8f212c513c85feb977db3bc959))
* add isSaving and savingError properties to RecordResolution interface ([cbe2b3a](https://github.com/hizzle-co/hizzle/commit/cbe2b3a595db12d07ee1a522af1a2ee64285b7e5))
* add selection management for collection records with toggle actions and query state updates ([1c539af](https://github.com/hizzle-co/hizzle/commit/1c539af2b2e94494346e5e505d0ede337cee3f23))
* enhance record viewing experience with new Tabs component and improved layout for titles and actions ([dc358ce](https://github.com/hizzle-co/hizzle/commit/dc358ce4ebfc84ea06e8f10a8224915883ed2872))
* enhance table component with pagination, sorting, and loading states; improve styling and add empty message support ([8b29e0d](https://github.com/hizzle-co/hizzle/commit/8b29e0d6c80fc8f4d9ffbb9efb9ed9015ef93f29))
* implement batch action handling for collection records with cache invalidation support ([519c3ac](https://github.com/hizzle-co/hizzle/commit/519c3ac27b04a2f110e4cb3997423845194bea30))
* implement bulk delete functionality for collection records with user confirmation modal ([b4f6f0a](https://github.com/hizzle-co/hizzle/commit/b4f6f0ab1d9d6572235318e58cefa3252f662b72))
* implement collection record overview functionality with new action, reducer, and selector ([4793c47](https://github.com/hizzle-co/hizzle/commit/4793c47eb7170a4a84ee01aaa032f167cc8e27dd))
* implement remote actions handling in the store with new selectors, actions, and reducer integration ([dbb989d](https://github.com/hizzle-co/hizzle/commit/dbb989d1614783641a8c71f323de9f0c88255011))
* update selection management for collection records to use a boolean map for selected state and refactor related actions and reducers ([b8b4110](https://github.com/hizzle-co/hizzle/commit/b8b4110403c51de72599f188c0fd35dda506bcc6))



## 1.1.5 (2025-04-07)



## 0.0.3 (2023-06-16)





## [1.1.2](https://github.com/hizzle-co/hizzle/compare/@hizzlewp/store@0.0.2...@hizzlewp/store@1.1.2) (2025-10-06)



## 1.2.1 (2025-09-23)


### Bug Fixes

* **deps:** update dependency uuid to v13 ([#148](https://github.com/hizzle-co/hizzle/issues/148)) ([3e716bc](https://github.com/hizzle-co/hizzle/commit/3e716bc3b54f65991d01cdad21ce15aa1ad1d81b))


### Features

* **types:** add SavedFilter type and defaultFilters to CollectionConfig ([79ae47b](https://github.com/hizzle-co/hizzle/commit/79ae47bf5e1e8f44e98e24f2e4f0b41687f9e8dc))



# 1.2.0 (2025-07-23)



## 1.1.14 (2025-06-24)



## 1.1.13 (2025-06-24)



## 1.1.12 (2025-06-05)



## 1.1.11 (2025-05-03)


### Bug Fixes

* enhance shouldInvalidate logic to include recordId for cache invalidation ([9a31d72](https://github.com/hizzle-co/hizzle/commit/9a31d728ebb21e91b6e9d3a40d42d16bd9b1b70d))



## 1.1.10 (2025-04-27)



## 1.1.9 (2025-04-25)



## 1.1.8 (2025-04-25)



## 1.1.7 (2025-04-24)



## 1.1.6 (2025-04-19)


### Bug Fixes

* ensure getCollectionRecordEdits returns an empty object for undefined edits ([c09cd83](https://github.com/hizzle-co/hizzle/commit/c09cd83279898f09a2ee16188b3725f7e9f5993a))
* extend editCollectionRecord options to include isCached parameter ([f767014](https://github.com/hizzle-co/hizzle/commit/f767014203ff3078b4d86848502ef4fc46e3549f))


### Features

* add bulk update functionality for collection records with a user-friendly edit form and modal interface ([2bff479](https://github.com/hizzle-co/hizzle/commit/2bff479368f5f6ebc21402be0b86237da971430b))
* add EditRecordForm component and enhance store-ui styles ([d903be0](https://github.com/hizzle-co/hizzle/commit/d903be02f0c152e5a7cfcdefa49e675ecbab017d))
* add invalidation for collection record overview resolution in remote actions ([d867adb](https://github.com/hizzle-co/hizzle/commit/d867adb1c568aa8f212c513c85feb977db3bc959))
* add isSaving and savingError properties to RecordResolution interface ([cbe2b3a](https://github.com/hizzle-co/hizzle/commit/cbe2b3a595db12d07ee1a522af1a2ee64285b7e5))
* add selection management for collection records with toggle actions and query state updates ([1c539af](https://github.com/hizzle-co/hizzle/commit/1c539af2b2e94494346e5e505d0ede337cee3f23))
* enhance record viewing experience with new Tabs component and improved layout for titles and actions ([dc358ce](https://github.com/hizzle-co/hizzle/commit/dc358ce4ebfc84ea06e8f10a8224915883ed2872))
* enhance table component with pagination, sorting, and loading states; improve styling and add empty message support ([8b29e0d](https://github.com/hizzle-co/hizzle/commit/8b29e0d6c80fc8f4d9ffbb9efb9ed9015ef93f29))
* implement batch action handling for collection records with cache invalidation support ([519c3ac](https://github.com/hizzle-co/hizzle/commit/519c3ac27b04a2f110e4cb3997423845194bea30))
* implement bulk delete functionality for collection records with user confirmation modal ([b4f6f0a](https://github.com/hizzle-co/hizzle/commit/b4f6f0ab1d9d6572235318e58cefa3252f662b72))
* implement collection record overview functionality with new action, reducer, and selector ([4793c47](https://github.com/hizzle-co/hizzle/commit/4793c47eb7170a4a84ee01aaa032f167cc8e27dd))
* implement remote actions handling in the store with new selectors, actions, and reducer integration ([dbb989d](https://github.com/hizzle-co/hizzle/commit/dbb989d1614783641a8c71f323de9f0c88255011))
* update selection management for collection records to use a boolean map for selected state and refactor related actions and reducers ([b8b4110](https://github.com/hizzle-co/hizzle/commit/b8b4110403c51de72599f188c0fd35dda506bcc6))



## 1.1.5 (2025-04-07)



## 0.0.3 (2023-06-16)





## [1.1.1](https://github.com/hizzle-co/hizzle/compare/@hizzlewp/store@0.0.2...@hizzlewp/store@1.1.1) (2025-09-23)


### Bug Fixes

* **deps:** update dependency uuid to v13 ([#148](https://github.com/hizzle-co/hizzle/issues/148)) ([3e716bc](https://github.com/hizzle-co/hizzle/commit/3e716bc3b54f65991d01cdad21ce15aa1ad1d81b))


### Features

* **types:** add SavedFilter type and defaultFilters to CollectionConfig ([79ae47b](https://github.com/hizzle-co/hizzle/commit/79ae47bf5e1e8f44e98e24f2e4f0b41687f9e8dc))



# 1.2.0 (2025-07-23)



## 1.1.14 (2025-06-24)



## 1.1.13 (2025-06-24)



## 1.1.12 (2025-06-05)



## 1.1.11 (2025-05-03)


### Bug Fixes

* enhance shouldInvalidate logic to include recordId for cache invalidation ([9a31d72](https://github.com/hizzle-co/hizzle/commit/9a31d728ebb21e91b6e9d3a40d42d16bd9b1b70d))



## 1.1.10 (2025-04-27)



## 1.1.9 (2025-04-25)



## 1.1.8 (2025-04-25)



## 1.1.7 (2025-04-24)



## 1.1.6 (2025-04-19)


### Bug Fixes

* ensure getCollectionRecordEdits returns an empty object for undefined edits ([c09cd83](https://github.com/hizzle-co/hizzle/commit/c09cd83279898f09a2ee16188b3725f7e9f5993a))
* extend editCollectionRecord options to include isCached parameter ([f767014](https://github.com/hizzle-co/hizzle/commit/f767014203ff3078b4d86848502ef4fc46e3549f))


### Features

* add bulk update functionality for collection records with a user-friendly edit form and modal interface ([2bff479](https://github.com/hizzle-co/hizzle/commit/2bff479368f5f6ebc21402be0b86237da971430b))
* add EditRecordForm component and enhance store-ui styles ([d903be0](https://github.com/hizzle-co/hizzle/commit/d903be02f0c152e5a7cfcdefa49e675ecbab017d))
* add invalidation for collection record overview resolution in remote actions ([d867adb](https://github.com/hizzle-co/hizzle/commit/d867adb1c568aa8f212c513c85feb977db3bc959))
* add isSaving and savingError properties to RecordResolution interface ([cbe2b3a](https://github.com/hizzle-co/hizzle/commit/cbe2b3a595db12d07ee1a522af1a2ee64285b7e5))
* add selection management for collection records with toggle actions and query state updates ([1c539af](https://github.com/hizzle-co/hizzle/commit/1c539af2b2e94494346e5e505d0ede337cee3f23))
* enhance record viewing experience with new Tabs component and improved layout for titles and actions ([dc358ce](https://github.com/hizzle-co/hizzle/commit/dc358ce4ebfc84ea06e8f10a8224915883ed2872))
* enhance table component with pagination, sorting, and loading states; improve styling and add empty message support ([8b29e0d](https://github.com/hizzle-co/hizzle/commit/8b29e0d6c80fc8f4d9ffbb9efb9ed9015ef93f29))
* implement batch action handling for collection records with cache invalidation support ([519c3ac](https://github.com/hizzle-co/hizzle/commit/519c3ac27b04a2f110e4cb3997423845194bea30))
* implement bulk delete functionality for collection records with user confirmation modal ([b4f6f0a](https://github.com/hizzle-co/hizzle/commit/b4f6f0ab1d9d6572235318e58cefa3252f662b72))
* implement collection record overview functionality with new action, reducer, and selector ([4793c47](https://github.com/hizzle-co/hizzle/commit/4793c47eb7170a4a84ee01aaa032f167cc8e27dd))
* implement remote actions handling in the store with new selectors, actions, and reducer integration ([dbb989d](https://github.com/hizzle-co/hizzle/commit/dbb989d1614783641a8c71f323de9f0c88255011))
* update selection management for collection records to use a boolean map for selected state and refactor related actions and reducers ([b8b4110](https://github.com/hizzle-co/hizzle/commit/b8b4110403c51de72599f188c0fd35dda506bcc6))



## 1.1.5 (2025-04-07)



## 0.0.3 (2023-06-16)





# [1.1.0](https://github.com/hizzle-co/hizzle/compare/@hizzlewp/store@0.0.2...@hizzlewp/store@1.1.0) (2025-07-23)



## 1.1.14 (2025-06-24)



## 1.1.13 (2025-06-24)



## 1.1.12 (2025-06-05)



## 1.1.11 (2025-05-03)


### Bug Fixes

* enhance shouldInvalidate logic to include recordId for cache invalidation ([9a31d72](https://github.com/hizzle-co/hizzle/commit/9a31d728ebb21e91b6e9d3a40d42d16bd9b1b70d))



## 1.1.10 (2025-04-27)



## 1.1.9 (2025-04-25)



## 1.1.8 (2025-04-25)



## 1.1.7 (2025-04-24)



## 1.1.6 (2025-04-19)


### Bug Fixes

* ensure getCollectionRecordEdits returns an empty object for undefined edits ([c09cd83](https://github.com/hizzle-co/hizzle/commit/c09cd83279898f09a2ee16188b3725f7e9f5993a))
* extend editCollectionRecord options to include isCached parameter ([f767014](https://github.com/hizzle-co/hizzle/commit/f767014203ff3078b4d86848502ef4fc46e3549f))


### Features

* add bulk update functionality for collection records with a user-friendly edit form and modal interface ([2bff479](https://github.com/hizzle-co/hizzle/commit/2bff479368f5f6ebc21402be0b86237da971430b))
* add EditRecordForm component and enhance store-ui styles ([d903be0](https://github.com/hizzle-co/hizzle/commit/d903be02f0c152e5a7cfcdefa49e675ecbab017d))
* add invalidation for collection record overview resolution in remote actions ([d867adb](https://github.com/hizzle-co/hizzle/commit/d867adb1c568aa8f212c513c85feb977db3bc959))
* add isSaving and savingError properties to RecordResolution interface ([cbe2b3a](https://github.com/hizzle-co/hizzle/commit/cbe2b3a595db12d07ee1a522af1a2ee64285b7e5))
* add selection management for collection records with toggle actions and query state updates ([1c539af](https://github.com/hizzle-co/hizzle/commit/1c539af2b2e94494346e5e505d0ede337cee3f23))
* enhance record viewing experience with new Tabs component and improved layout for titles and actions ([dc358ce](https://github.com/hizzle-co/hizzle/commit/dc358ce4ebfc84ea06e8f10a8224915883ed2872))
* enhance table component with pagination, sorting, and loading states; improve styling and add empty message support ([8b29e0d](https://github.com/hizzle-co/hizzle/commit/8b29e0d6c80fc8f4d9ffbb9efb9ed9015ef93f29))
* implement batch action handling for collection records with cache invalidation support ([519c3ac](https://github.com/hizzle-co/hizzle/commit/519c3ac27b04a2f110e4cb3997423845194bea30))
* implement bulk delete functionality for collection records with user confirmation modal ([b4f6f0a](https://github.com/hizzle-co/hizzle/commit/b4f6f0ab1d9d6572235318e58cefa3252f662b72))
* implement collection record overview functionality with new action, reducer, and selector ([4793c47](https://github.com/hizzle-co/hizzle/commit/4793c47eb7170a4a84ee01aaa032f167cc8e27dd))
* implement remote actions handling in the store with new selectors, actions, and reducer integration ([dbb989d](https://github.com/hizzle-co/hizzle/commit/dbb989d1614783641a8c71f323de9f0c88255011))
* update selection management for collection records to use a boolean map for selected state and refactor related actions and reducers ([b8b4110](https://github.com/hizzle-co/hizzle/commit/b8b4110403c51de72599f188c0fd35dda506bcc6))



## 1.1.5 (2025-04-07)



## 0.0.3 (2023-06-16)





## [1.0.10](https://github.com/hizzle-co/hizzle/compare/@hizzlewp/store@0.0.2...@hizzlewp/store@1.0.10) (2025-06-24)



## 1.1.13 (2025-06-24)



## 1.1.12 (2025-06-05)



## 1.1.11 (2025-05-03)


### Bug Fixes

* enhance shouldInvalidate logic to include recordId for cache invalidation ([9a31d72](https://github.com/hizzle-co/hizzle/commit/9a31d728ebb21e91b6e9d3a40d42d16bd9b1b70d))



## 1.1.10 (2025-04-27)



## 1.1.9 (2025-04-25)



## 1.1.8 (2025-04-25)



## 1.1.7 (2025-04-24)



## 1.1.6 (2025-04-19)


### Bug Fixes

* ensure getCollectionRecordEdits returns an empty object for undefined edits ([c09cd83](https://github.com/hizzle-co/hizzle/commit/c09cd83279898f09a2ee16188b3725f7e9f5993a))
* extend editCollectionRecord options to include isCached parameter ([f767014](https://github.com/hizzle-co/hizzle/commit/f767014203ff3078b4d86848502ef4fc46e3549f))


### Features

* add bulk update functionality for collection records with a user-friendly edit form and modal interface ([2bff479](https://github.com/hizzle-co/hizzle/commit/2bff479368f5f6ebc21402be0b86237da971430b))
* add EditRecordForm component and enhance store-ui styles ([d903be0](https://github.com/hizzle-co/hizzle/commit/d903be02f0c152e5a7cfcdefa49e675ecbab017d))
* add invalidation for collection record overview resolution in remote actions ([d867adb](https://github.com/hizzle-co/hizzle/commit/d867adb1c568aa8f212c513c85feb977db3bc959))
* add isSaving and savingError properties to RecordResolution interface ([cbe2b3a](https://github.com/hizzle-co/hizzle/commit/cbe2b3a595db12d07ee1a522af1a2ee64285b7e5))
* add selection management for collection records with toggle actions and query state updates ([1c539af](https://github.com/hizzle-co/hizzle/commit/1c539af2b2e94494346e5e505d0ede337cee3f23))
* enhance record viewing experience with new Tabs component and improved layout for titles and actions ([dc358ce](https://github.com/hizzle-co/hizzle/commit/dc358ce4ebfc84ea06e8f10a8224915883ed2872))
* enhance table component with pagination, sorting, and loading states; improve styling and add empty message support ([8b29e0d](https://github.com/hizzle-co/hizzle/commit/8b29e0d6c80fc8f4d9ffbb9efb9ed9015ef93f29))
* implement batch action handling for collection records with cache invalidation support ([519c3ac](https://github.com/hizzle-co/hizzle/commit/519c3ac27b04a2f110e4cb3997423845194bea30))
* implement bulk delete functionality for collection records with user confirmation modal ([b4f6f0a](https://github.com/hizzle-co/hizzle/commit/b4f6f0ab1d9d6572235318e58cefa3252f662b72))
* implement collection record overview functionality with new action, reducer, and selector ([4793c47](https://github.com/hizzle-co/hizzle/commit/4793c47eb7170a4a84ee01aaa032f167cc8e27dd))
* implement remote actions handling in the store with new selectors, actions, and reducer integration ([dbb989d](https://github.com/hizzle-co/hizzle/commit/dbb989d1614783641a8c71f323de9f0c88255011))
* update selection management for collection records to use a boolean map for selected state and refactor related actions and reducers ([b8b4110](https://github.com/hizzle-co/hizzle/commit/b8b4110403c51de72599f188c0fd35dda506bcc6))



## 1.1.5 (2025-04-07)



## 0.0.3 (2023-06-16)





## [1.0.9](https://github.com/hizzle-co/hizzle/compare/@hizzlewp/store@0.0.2...@hizzlewp/store@1.0.9) (2025-06-24)



## 1.1.12 (2025-06-05)



## 1.1.11 (2025-05-03)


### Bug Fixes

* enhance shouldInvalidate logic to include recordId for cache invalidation ([9a31d72](https://github.com/hizzle-co/hizzle/commit/9a31d728ebb21e91b6e9d3a40d42d16bd9b1b70d))



## 1.1.10 (2025-04-27)



## 1.1.9 (2025-04-25)



## 1.1.8 (2025-04-25)



## 1.1.7 (2025-04-24)



## 1.1.6 (2025-04-19)


### Bug Fixes

* ensure getCollectionRecordEdits returns an empty object for undefined edits ([c09cd83](https://github.com/hizzle-co/hizzle/commit/c09cd83279898f09a2ee16188b3725f7e9f5993a))
* extend editCollectionRecord options to include isCached parameter ([f767014](https://github.com/hizzle-co/hizzle/commit/f767014203ff3078b4d86848502ef4fc46e3549f))


### Features

* add bulk update functionality for collection records with a user-friendly edit form and modal interface ([2bff479](https://github.com/hizzle-co/hizzle/commit/2bff479368f5f6ebc21402be0b86237da971430b))
* add EditRecordForm component and enhance store-ui styles ([d903be0](https://github.com/hizzle-co/hizzle/commit/d903be02f0c152e5a7cfcdefa49e675ecbab017d))
* add invalidation for collection record overview resolution in remote actions ([d867adb](https://github.com/hizzle-co/hizzle/commit/d867adb1c568aa8f212c513c85feb977db3bc959))
* add isSaving and savingError properties to RecordResolution interface ([cbe2b3a](https://github.com/hizzle-co/hizzle/commit/cbe2b3a595db12d07ee1a522af1a2ee64285b7e5))
* add selection management for collection records with toggle actions and query state updates ([1c539af](https://github.com/hizzle-co/hizzle/commit/1c539af2b2e94494346e5e505d0ede337cee3f23))
* enhance record viewing experience with new Tabs component and improved layout for titles and actions ([dc358ce](https://github.com/hizzle-co/hizzle/commit/dc358ce4ebfc84ea06e8f10a8224915883ed2872))
* enhance table component with pagination, sorting, and loading states; improve styling and add empty message support ([8b29e0d](https://github.com/hizzle-co/hizzle/commit/8b29e0d6c80fc8f4d9ffbb9efb9ed9015ef93f29))
* implement batch action handling for collection records with cache invalidation support ([519c3ac](https://github.com/hizzle-co/hizzle/commit/519c3ac27b04a2f110e4cb3997423845194bea30))
* implement bulk delete functionality for collection records with user confirmation modal ([b4f6f0a](https://github.com/hizzle-co/hizzle/commit/b4f6f0ab1d9d6572235318e58cefa3252f662b72))
* implement collection record overview functionality with new action, reducer, and selector ([4793c47](https://github.com/hizzle-co/hizzle/commit/4793c47eb7170a4a84ee01aaa032f167cc8e27dd))
* implement remote actions handling in the store with new selectors, actions, and reducer integration ([dbb989d](https://github.com/hizzle-co/hizzle/commit/dbb989d1614783641a8c71f323de9f0c88255011))
* update selection management for collection records to use a boolean map for selected state and refactor related actions and reducers ([b8b4110](https://github.com/hizzle-co/hizzle/commit/b8b4110403c51de72599f188c0fd35dda506bcc6))



## 1.1.5 (2025-04-07)



## 0.0.3 (2023-06-16)





## [1.0.8](https://github.com/hizzle-co/hizzle/compare/@hizzlewp/store@0.0.2...@hizzlewp/store@1.0.8) (2025-06-05)



## 1.1.11 (2025-05-03)


### Bug Fixes

* enhance shouldInvalidate logic to include recordId for cache invalidation ([9a31d72](https://github.com/hizzle-co/hizzle/commit/9a31d728ebb21e91b6e9d3a40d42d16bd9b1b70d))



## 1.1.10 (2025-04-27)



## 1.1.9 (2025-04-25)



## 1.1.8 (2025-04-25)



## 1.1.7 (2025-04-24)



## 1.1.6 (2025-04-19)


### Bug Fixes

* ensure getCollectionRecordEdits returns an empty object for undefined edits ([c09cd83](https://github.com/hizzle-co/hizzle/commit/c09cd83279898f09a2ee16188b3725f7e9f5993a))
* extend editCollectionRecord options to include isCached parameter ([f767014](https://github.com/hizzle-co/hizzle/commit/f767014203ff3078b4d86848502ef4fc46e3549f))


### Features

* add bulk update functionality for collection records with a user-friendly edit form and modal interface ([2bff479](https://github.com/hizzle-co/hizzle/commit/2bff479368f5f6ebc21402be0b86237da971430b))
* add EditRecordForm component and enhance store-ui styles ([d903be0](https://github.com/hizzle-co/hizzle/commit/d903be02f0c152e5a7cfcdefa49e675ecbab017d))
* add invalidation for collection record overview resolution in remote actions ([d867adb](https://github.com/hizzle-co/hizzle/commit/d867adb1c568aa8f212c513c85feb977db3bc959))
* add isSaving and savingError properties to RecordResolution interface ([cbe2b3a](https://github.com/hizzle-co/hizzle/commit/cbe2b3a595db12d07ee1a522af1a2ee64285b7e5))
* add selection management for collection records with toggle actions and query state updates ([1c539af](https://github.com/hizzle-co/hizzle/commit/1c539af2b2e94494346e5e505d0ede337cee3f23))
* enhance record viewing experience with new Tabs component and improved layout for titles and actions ([dc358ce](https://github.com/hizzle-co/hizzle/commit/dc358ce4ebfc84ea06e8f10a8224915883ed2872))
* enhance table component with pagination, sorting, and loading states; improve styling and add empty message support ([8b29e0d](https://github.com/hizzle-co/hizzle/commit/8b29e0d6c80fc8f4d9ffbb9efb9ed9015ef93f29))
* implement batch action handling for collection records with cache invalidation support ([519c3ac](https://github.com/hizzle-co/hizzle/commit/519c3ac27b04a2f110e4cb3997423845194bea30))
* implement bulk delete functionality for collection records with user confirmation modal ([b4f6f0a](https://github.com/hizzle-co/hizzle/commit/b4f6f0ab1d9d6572235318e58cefa3252f662b72))
* implement collection record overview functionality with new action, reducer, and selector ([4793c47](https://github.com/hizzle-co/hizzle/commit/4793c47eb7170a4a84ee01aaa032f167cc8e27dd))
* implement remote actions handling in the store with new selectors, actions, and reducer integration ([dbb989d](https://github.com/hizzle-co/hizzle/commit/dbb989d1614783641a8c71f323de9f0c88255011))
* update selection management for collection records to use a boolean map for selected state and refactor related actions and reducers ([b8b4110](https://github.com/hizzle-co/hizzle/commit/b8b4110403c51de72599f188c0fd35dda506bcc6))



## 1.1.5 (2025-04-07)



## 0.0.3 (2023-06-16)





## [1.0.7](https://github.com/hizzle-co/hizzle/compare/@hizzlewp/store@0.0.2...@hizzlewp/store@1.0.7) (2025-05-03)


### Bug Fixes

* enhance shouldInvalidate logic to include recordId for cache invalidation ([9a31d72](https://github.com/hizzle-co/hizzle/commit/9a31d728ebb21e91b6e9d3a40d42d16bd9b1b70d))



## 1.1.10 (2025-04-27)



## 1.1.9 (2025-04-25)



## 1.1.8 (2025-04-25)



## 1.1.7 (2025-04-24)



## 1.1.6 (2025-04-19)


### Bug Fixes

* ensure getCollectionRecordEdits returns an empty object for undefined edits ([c09cd83](https://github.com/hizzle-co/hizzle/commit/c09cd83279898f09a2ee16188b3725f7e9f5993a))
* extend editCollectionRecord options to include isCached parameter ([f767014](https://github.com/hizzle-co/hizzle/commit/f767014203ff3078b4d86848502ef4fc46e3549f))


### Features

* add bulk update functionality for collection records with a user-friendly edit form and modal interface ([2bff479](https://github.com/hizzle-co/hizzle/commit/2bff479368f5f6ebc21402be0b86237da971430b))
* add EditRecordForm component and enhance store-ui styles ([d903be0](https://github.com/hizzle-co/hizzle/commit/d903be02f0c152e5a7cfcdefa49e675ecbab017d))
* add invalidation for collection record overview resolution in remote actions ([d867adb](https://github.com/hizzle-co/hizzle/commit/d867adb1c568aa8f212c513c85feb977db3bc959))
* add isSaving and savingError properties to RecordResolution interface ([cbe2b3a](https://github.com/hizzle-co/hizzle/commit/cbe2b3a595db12d07ee1a522af1a2ee64285b7e5))
* add selection management for collection records with toggle actions and query state updates ([1c539af](https://github.com/hizzle-co/hizzle/commit/1c539af2b2e94494346e5e505d0ede337cee3f23))
* enhance record viewing experience with new Tabs component and improved layout for titles and actions ([dc358ce](https://github.com/hizzle-co/hizzle/commit/dc358ce4ebfc84ea06e8f10a8224915883ed2872))
* enhance table component with pagination, sorting, and loading states; improve styling and add empty message support ([8b29e0d](https://github.com/hizzle-co/hizzle/commit/8b29e0d6c80fc8f4d9ffbb9efb9ed9015ef93f29))
* implement batch action handling for collection records with cache invalidation support ([519c3ac](https://github.com/hizzle-co/hizzle/commit/519c3ac27b04a2f110e4cb3997423845194bea30))
* implement bulk delete functionality for collection records with user confirmation modal ([b4f6f0a](https://github.com/hizzle-co/hizzle/commit/b4f6f0ab1d9d6572235318e58cefa3252f662b72))
* implement collection record overview functionality with new action, reducer, and selector ([4793c47](https://github.com/hizzle-co/hizzle/commit/4793c47eb7170a4a84ee01aaa032f167cc8e27dd))
* implement remote actions handling in the store with new selectors, actions, and reducer integration ([dbb989d](https://github.com/hizzle-co/hizzle/commit/dbb989d1614783641a8c71f323de9f0c88255011))
* update selection management for collection records to use a boolean map for selected state and refactor related actions and reducers ([b8b4110](https://github.com/hizzle-co/hizzle/commit/b8b4110403c51de72599f188c0fd35dda506bcc6))



## 1.1.5 (2025-04-07)



## 0.0.3 (2023-06-16)





## [1.0.6](https://github.com/hizzle-co/hizzle/compare/@hizzlewp/store@0.0.2...@hizzlewp/store@1.0.6) (2025-04-27)



## 1.1.9 (2025-04-25)



## 1.1.8 (2025-04-25)



## 1.1.7 (2025-04-24)



## 1.1.6 (2025-04-19)


### Bug Fixes

* ensure getCollectionRecordEdits returns an empty object for undefined edits ([c09cd83](https://github.com/hizzle-co/hizzle/commit/c09cd83279898f09a2ee16188b3725f7e9f5993a))
* extend editCollectionRecord options to include isCached parameter ([f767014](https://github.com/hizzle-co/hizzle/commit/f767014203ff3078b4d86848502ef4fc46e3549f))


### Features

* add bulk update functionality for collection records with a user-friendly edit form and modal interface ([2bff479](https://github.com/hizzle-co/hizzle/commit/2bff479368f5f6ebc21402be0b86237da971430b))
* add EditRecordForm component and enhance store-ui styles ([d903be0](https://github.com/hizzle-co/hizzle/commit/d903be02f0c152e5a7cfcdefa49e675ecbab017d))
* add invalidation for collection record overview resolution in remote actions ([d867adb](https://github.com/hizzle-co/hizzle/commit/d867adb1c568aa8f212c513c85feb977db3bc959))
* add isSaving and savingError properties to RecordResolution interface ([cbe2b3a](https://github.com/hizzle-co/hizzle/commit/cbe2b3a595db12d07ee1a522af1a2ee64285b7e5))
* add selection management for collection records with toggle actions and query state updates ([1c539af](https://github.com/hizzle-co/hizzle/commit/1c539af2b2e94494346e5e505d0ede337cee3f23))
* enhance record viewing experience with new Tabs component and improved layout for titles and actions ([dc358ce](https://github.com/hizzle-co/hizzle/commit/dc358ce4ebfc84ea06e8f10a8224915883ed2872))
* enhance table component with pagination, sorting, and loading states; improve styling and add empty message support ([8b29e0d](https://github.com/hizzle-co/hizzle/commit/8b29e0d6c80fc8f4d9ffbb9efb9ed9015ef93f29))
* implement batch action handling for collection records with cache invalidation support ([519c3ac](https://github.com/hizzle-co/hizzle/commit/519c3ac27b04a2f110e4cb3997423845194bea30))
* implement bulk delete functionality for collection records with user confirmation modal ([b4f6f0a](https://github.com/hizzle-co/hizzle/commit/b4f6f0ab1d9d6572235318e58cefa3252f662b72))
* implement collection record overview functionality with new action, reducer, and selector ([4793c47](https://github.com/hizzle-co/hizzle/commit/4793c47eb7170a4a84ee01aaa032f167cc8e27dd))
* implement remote actions handling in the store with new selectors, actions, and reducer integration ([dbb989d](https://github.com/hizzle-co/hizzle/commit/dbb989d1614783641a8c71f323de9f0c88255011))
* update selection management for collection records to use a boolean map for selected state and refactor related actions and reducers ([b8b4110](https://github.com/hizzle-co/hizzle/commit/b8b4110403c51de72599f188c0fd35dda506bcc6))



## 1.1.5 (2025-04-07)



## 0.0.3 (2023-06-16)





## [1.0.5](https://github.com/hizzle-co/hizzle/compare/@hizzlewp/store@0.0.2...@hizzlewp/store@1.0.5) (2025-04-25)



## 1.1.8 (2025-04-25)



## 1.1.7 (2025-04-24)



## 1.1.6 (2025-04-19)


### Bug Fixes

* ensure getCollectionRecordEdits returns an empty object for undefined edits ([c09cd83](https://github.com/hizzle-co/hizzle/commit/c09cd83279898f09a2ee16188b3725f7e9f5993a))
* extend editCollectionRecord options to include isCached parameter ([f767014](https://github.com/hizzle-co/hizzle/commit/f767014203ff3078b4d86848502ef4fc46e3549f))


### Features

* add bulk update functionality for collection records with a user-friendly edit form and modal interface ([2bff479](https://github.com/hizzle-co/hizzle/commit/2bff479368f5f6ebc21402be0b86237da971430b))
* add EditRecordForm component and enhance store-ui styles ([d903be0](https://github.com/hizzle-co/hizzle/commit/d903be02f0c152e5a7cfcdefa49e675ecbab017d))
* add invalidation for collection record overview resolution in remote actions ([d867adb](https://github.com/hizzle-co/hizzle/commit/d867adb1c568aa8f212c513c85feb977db3bc959))
* add isSaving and savingError properties to RecordResolution interface ([cbe2b3a](https://github.com/hizzle-co/hizzle/commit/cbe2b3a595db12d07ee1a522af1a2ee64285b7e5))
* add selection management for collection records with toggle actions and query state updates ([1c539af](https://github.com/hizzle-co/hizzle/commit/1c539af2b2e94494346e5e505d0ede337cee3f23))
* enhance record viewing experience with new Tabs component and improved layout for titles and actions ([dc358ce](https://github.com/hizzle-co/hizzle/commit/dc358ce4ebfc84ea06e8f10a8224915883ed2872))
* enhance table component with pagination, sorting, and loading states; improve styling and add empty message support ([8b29e0d](https://github.com/hizzle-co/hizzle/commit/8b29e0d6c80fc8f4d9ffbb9efb9ed9015ef93f29))
* implement batch action handling for collection records with cache invalidation support ([519c3ac](https://github.com/hizzle-co/hizzle/commit/519c3ac27b04a2f110e4cb3997423845194bea30))
* implement bulk delete functionality for collection records with user confirmation modal ([b4f6f0a](https://github.com/hizzle-co/hizzle/commit/b4f6f0ab1d9d6572235318e58cefa3252f662b72))
* implement collection record overview functionality with new action, reducer, and selector ([4793c47](https://github.com/hizzle-co/hizzle/commit/4793c47eb7170a4a84ee01aaa032f167cc8e27dd))
* implement remote actions handling in the store with new selectors, actions, and reducer integration ([dbb989d](https://github.com/hizzle-co/hizzle/commit/dbb989d1614783641a8c71f323de9f0c88255011))
* update selection management for collection records to use a boolean map for selected state and refactor related actions and reducers ([b8b4110](https://github.com/hizzle-co/hizzle/commit/b8b4110403c51de72599f188c0fd35dda506bcc6))



## 1.1.5 (2025-04-07)



## 0.0.3 (2023-06-16)





## [1.0.4](https://github.com/hizzle-co/hizzle/compare/@hizzlewp/store@0.0.2...@hizzlewp/store@1.0.4) (2025-04-25)



## 1.1.7 (2025-04-24)



## 1.1.6 (2025-04-19)


### Bug Fixes

* ensure getCollectionRecordEdits returns an empty object for undefined edits ([c09cd83](https://github.com/hizzle-co/hizzle/commit/c09cd83279898f09a2ee16188b3725f7e9f5993a))
* extend editCollectionRecord options to include isCached parameter ([f767014](https://github.com/hizzle-co/hizzle/commit/f767014203ff3078b4d86848502ef4fc46e3549f))


### Features

* add bulk update functionality for collection records with a user-friendly edit form and modal interface ([2bff479](https://github.com/hizzle-co/hizzle/commit/2bff479368f5f6ebc21402be0b86237da971430b))
* add EditRecordForm component and enhance store-ui styles ([d903be0](https://github.com/hizzle-co/hizzle/commit/d903be02f0c152e5a7cfcdefa49e675ecbab017d))
* add invalidation for collection record overview resolution in remote actions ([d867adb](https://github.com/hizzle-co/hizzle/commit/d867adb1c568aa8f212c513c85feb977db3bc959))
* add isSaving and savingError properties to RecordResolution interface ([cbe2b3a](https://github.com/hizzle-co/hizzle/commit/cbe2b3a595db12d07ee1a522af1a2ee64285b7e5))
* add selection management for collection records with toggle actions and query state updates ([1c539af](https://github.com/hizzle-co/hizzle/commit/1c539af2b2e94494346e5e505d0ede337cee3f23))
* enhance record viewing experience with new Tabs component and improved layout for titles and actions ([dc358ce](https://github.com/hizzle-co/hizzle/commit/dc358ce4ebfc84ea06e8f10a8224915883ed2872))
* enhance table component with pagination, sorting, and loading states; improve styling and add empty message support ([8b29e0d](https://github.com/hizzle-co/hizzle/commit/8b29e0d6c80fc8f4d9ffbb9efb9ed9015ef93f29))
* implement batch action handling for collection records with cache invalidation support ([519c3ac](https://github.com/hizzle-co/hizzle/commit/519c3ac27b04a2f110e4cb3997423845194bea30))
* implement bulk delete functionality for collection records with user confirmation modal ([b4f6f0a](https://github.com/hizzle-co/hizzle/commit/b4f6f0ab1d9d6572235318e58cefa3252f662b72))
* implement collection record overview functionality with new action, reducer, and selector ([4793c47](https://github.com/hizzle-co/hizzle/commit/4793c47eb7170a4a84ee01aaa032f167cc8e27dd))
* implement remote actions handling in the store with new selectors, actions, and reducer integration ([dbb989d](https://github.com/hizzle-co/hizzle/commit/dbb989d1614783641a8c71f323de9f0c88255011))
* update selection management for collection records to use a boolean map for selected state and refactor related actions and reducers ([b8b4110](https://github.com/hizzle-co/hizzle/commit/b8b4110403c51de72599f188c0fd35dda506bcc6))



## 1.1.5 (2025-04-07)



## 0.0.3 (2023-06-16)





## [1.0.3](https://github.com/hizzle-co/hizzle/compare/@hizzlewp/store@0.0.2...@hizzlewp/store@1.0.3) (2025-04-24)



## 1.1.6 (2025-04-19)


### Bug Fixes

* ensure getCollectionRecordEdits returns an empty object for undefined edits ([c09cd83](https://github.com/hizzle-co/hizzle/commit/c09cd83279898f09a2ee16188b3725f7e9f5993a))
* extend editCollectionRecord options to include isCached parameter ([f767014](https://github.com/hizzle-co/hizzle/commit/f767014203ff3078b4d86848502ef4fc46e3549f))


### Features

* add bulk update functionality for collection records with a user-friendly edit form and modal interface ([2bff479](https://github.com/hizzle-co/hizzle/commit/2bff479368f5f6ebc21402be0b86237da971430b))
* add EditRecordForm component and enhance store-ui styles ([d903be0](https://github.com/hizzle-co/hizzle/commit/d903be02f0c152e5a7cfcdefa49e675ecbab017d))
* add invalidation for collection record overview resolution in remote actions ([d867adb](https://github.com/hizzle-co/hizzle/commit/d867adb1c568aa8f212c513c85feb977db3bc959))
* add isSaving and savingError properties to RecordResolution interface ([cbe2b3a](https://github.com/hizzle-co/hizzle/commit/cbe2b3a595db12d07ee1a522af1a2ee64285b7e5))
* add selection management for collection records with toggle actions and query state updates ([1c539af](https://github.com/hizzle-co/hizzle/commit/1c539af2b2e94494346e5e505d0ede337cee3f23))
* enhance record viewing experience with new Tabs component and improved layout for titles and actions ([dc358ce](https://github.com/hizzle-co/hizzle/commit/dc358ce4ebfc84ea06e8f10a8224915883ed2872))
* enhance table component with pagination, sorting, and loading states; improve styling and add empty message support ([8b29e0d](https://github.com/hizzle-co/hizzle/commit/8b29e0d6c80fc8f4d9ffbb9efb9ed9015ef93f29))
* implement batch action handling for collection records with cache invalidation support ([519c3ac](https://github.com/hizzle-co/hizzle/commit/519c3ac27b04a2f110e4cb3997423845194bea30))
* implement bulk delete functionality for collection records with user confirmation modal ([b4f6f0a](https://github.com/hizzle-co/hizzle/commit/b4f6f0ab1d9d6572235318e58cefa3252f662b72))
* implement collection record overview functionality with new action, reducer, and selector ([4793c47](https://github.com/hizzle-co/hizzle/commit/4793c47eb7170a4a84ee01aaa032f167cc8e27dd))
* implement remote actions handling in the store with new selectors, actions, and reducer integration ([dbb989d](https://github.com/hizzle-co/hizzle/commit/dbb989d1614783641a8c71f323de9f0c88255011))
* update selection management for collection records to use a boolean map for selected state and refactor related actions and reducers ([b8b4110](https://github.com/hizzle-co/hizzle/commit/b8b4110403c51de72599f188c0fd35dda506bcc6))



## 1.1.5 (2025-04-07)



## 0.0.3 (2023-06-16)





## [1.0.2](https://github.com/hizzle-co/hizzle/compare/@hizzlewp/store@0.0.2...@hizzlewp/store@1.0.2) (2025-04-19)


### Bug Fixes

* ensure getCollectionRecordEdits returns an empty object for undefined edits ([c09cd83](https://github.com/hizzle-co/hizzle/commit/c09cd83279898f09a2ee16188b3725f7e9f5993a))
* extend editCollectionRecord options to include isCached parameter ([f767014](https://github.com/hizzle-co/hizzle/commit/f767014203ff3078b4d86848502ef4fc46e3549f))


### Features

* add bulk update functionality for collection records with a user-friendly edit form and modal interface ([2bff479](https://github.com/hizzle-co/hizzle/commit/2bff479368f5f6ebc21402be0b86237da971430b))
* add EditRecordForm component and enhance store-ui styles ([d903be0](https://github.com/hizzle-co/hizzle/commit/d903be02f0c152e5a7cfcdefa49e675ecbab017d))
* add invalidation for collection record overview resolution in remote actions ([d867adb](https://github.com/hizzle-co/hizzle/commit/d867adb1c568aa8f212c513c85feb977db3bc959))
* add isSaving and savingError properties to RecordResolution interface ([cbe2b3a](https://github.com/hizzle-co/hizzle/commit/cbe2b3a595db12d07ee1a522af1a2ee64285b7e5))
* add selection management for collection records with toggle actions and query state updates ([1c539af](https://github.com/hizzle-co/hizzle/commit/1c539af2b2e94494346e5e505d0ede337cee3f23))
* enhance record viewing experience with new Tabs component and improved layout for titles and actions ([dc358ce](https://github.com/hizzle-co/hizzle/commit/dc358ce4ebfc84ea06e8f10a8224915883ed2872))
* enhance table component with pagination, sorting, and loading states; improve styling and add empty message support ([8b29e0d](https://github.com/hizzle-co/hizzle/commit/8b29e0d6c80fc8f4d9ffbb9efb9ed9015ef93f29))
* implement batch action handling for collection records with cache invalidation support ([519c3ac](https://github.com/hizzle-co/hizzle/commit/519c3ac27b04a2f110e4cb3997423845194bea30))
* implement bulk delete functionality for collection records with user confirmation modal ([b4f6f0a](https://github.com/hizzle-co/hizzle/commit/b4f6f0ab1d9d6572235318e58cefa3252f662b72))
* implement collection record overview functionality with new action, reducer, and selector ([4793c47](https://github.com/hizzle-co/hizzle/commit/4793c47eb7170a4a84ee01aaa032f167cc8e27dd))
* implement remote actions handling in the store with new selectors, actions, and reducer integration ([dbb989d](https://github.com/hizzle-co/hizzle/commit/dbb989d1614783641a8c71f323de9f0c88255011))
* update selection management for collection records to use a boolean map for selected state and refactor related actions and reducers ([b8b4110](https://github.com/hizzle-co/hizzle/commit/b8b4110403c51de72599f188c0fd35dda506bcc6))



## 1.1.5 (2025-04-07)



## 0.0.3 (2023-06-16)





## [1.0.1](https://github.com/hizzle-co/hizzle/compare/@hizzlewp/store@0.0.2...@hizzlewp/store@1.0.1) (2025-04-07)



## 0.0.3 (2023-06-16)

**Note:** Version bump only for package @hizzlewp/store
