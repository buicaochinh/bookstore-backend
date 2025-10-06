import { User } from "./userTypes";

// GraphQL context type
export interface GraphQLContext {
  user?: User;
}
