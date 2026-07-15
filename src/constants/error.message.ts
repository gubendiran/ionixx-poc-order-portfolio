export const ERROR_MESSAGES = {
  AUTH: {
    INVALID_TOKEN: 'Invalid or expired token.',
    UNAUTHORIZED: 'You must log in to access this resource.',
  },
  VALIDATION: {
    MISSING_FIELDS: 'Required fields are missing.',
    REQUEST_VALIDATION_FAILD: 'Request validation failed'
  },
  SERVER: {
    GENERIC: 'Something went wrong on our end. Please try again later.',
  },
  ORDER: {
    ORDER_NOT_FOUND: 'Order not found'
  }
} as const;