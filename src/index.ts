import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
import { mergeResolvers, mergeTypeDefs } from "@graphql-tools/merge";
import RoleTypedef from "./modules/Role/Role.typedef.js";
import UserTypedef from "./modules/User/User.typedef.js";
import UserResolver from "./modules/User/User.resolver.js";
import ApolloServerConfig from "./shared/interfaces/ApolloServerConfig.interface.js";
import UserRepository from "./modules/User/User.repository.js";


const commonTypeDefs = `#graphql
    type Query
    
`;

const typeDefs = mergeTypeDefs([
    commonTypeDefs,
    RoleTypedef,
    UserTypedef
]);

const resolvers = mergeResolvers([
    UserResolver
]);


const server = new ApolloServer<ApolloServerConfig>({
    typeDefs,
    resolvers,
});

const {url} = await startStandaloneServer(server, {
    listen: {port: 4000},
    context: async ({req}) => {
        const {cache} = server;
        return {
            token: req.headers.authorization?.slice(7) || "",
            dataSources: {
                usersApi: new UserRepository({cache})
            }
        };
    },
});

console.log(`🚀  Server ready at: ${url}`);