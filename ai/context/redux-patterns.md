# Redux Patterns

## Rules

* One slice per feature
* Use createSlice
* Use createAsyncThunk for async calls

## Example Flow

dispatch → thunk → service → update state

## Best Practices

* Keep state flat
* Use selectors
* Avoid business logic in reducers
