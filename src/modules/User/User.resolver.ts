import ApolloServerConfig from "../../shared/interfaces/ApolloServerConfig.interface.js";
import UserRepository from "./User.repository.js";
import { GraphQLError, GraphQLResolveInfo } from "graphql";

export default {
    Query: {
        users: (_: unknown, __: unknown, context: ApolloServerConfig) => context.dataSources.usersApi.getUsers(),
        user: async (parent: unknown, args: {id: {id: string}}, context: ApolloServerConfig, info: GraphQLResolveInfo) => {
            const {id} = args.id as {id: string};
            
            const users = await context.dataSources.usersApi.getUsers();
            const user = users.find(u => u.id === parseInt(id));
            if(!user) throw new GraphQLError("User not found", {
                extensions: {
                    code: "USER_NOT_FOUND",
                    stack: "User with ID " + id + " does not exist"
                },
               path: [info.path.key]
            })
            return user;
        }
    }
}