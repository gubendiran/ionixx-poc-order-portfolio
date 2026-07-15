import Joi from "joi";

const shareSchema = Joi.array().items(
    Joi.object({
        symbol: Joi.string().required(),
        percentage: Joi.number().integer().min(0).max(100).required(),
        marketPrice:Joi.number().positive().optional(),
    })
).min(1)
// do not allow duplicated symbol
.unique('symbol')
.custom((items, helpers) => {
  const total = items.reduce((sum: number, item: { percentage: number; }) => sum + item.percentage, 0);
  
  // Use a tiny float tolerance to avoid precision errors (e.g., 0.1 + 0.2 = 0.30000000000000004)
  if (Math.abs(total - 100) > 0.0001) {
    return helpers.error('percentage.missing');
  }
  
  return items;
})
.messages({
  'percentage.missing': 'Percentages must be sum up to 100'
});;

export const createOrderSchema = {
  body: Joi.object({
    orderType: Joi.string().valid('BUY', 'SELL').required(),
    investmentAmount: Joi.number().integer().min(1).required(),
    shares: shareSchema
  }).required(),
};

export const orderIdSchema = {
  params: Joi.object({
    id: Joi.string().uuid().required()
  })
};

export const OrderHistorySchema = {
  query: Joi.object({
    pageSize: Joi.number().integer().min(1).max(100).default(20).optional(),
    page: Joi.number().integer().min(0).optional(),
    orderType: Joi.string().valid('BUY', 'SELL').optional(),
  })
};
