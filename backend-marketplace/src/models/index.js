const Product=require('./Product');const User=require('./User');const Role=require('./Role');const Category=require('./Category');
Role.hasMany(User,{foreignKey:{name:'RoleId',allowNull:false}});User.belongsTo(Role,{foreignKey:{name:'RoleId',allowNull:false}});
Category.hasMany(Product,{foreignKey:{name:'CategoryId',allowNull:true}});Product.belongsTo(Category,{foreignKey:{name:'CategoryId',allowNull:true}});
module.exports={Product,User,Role,Category};
