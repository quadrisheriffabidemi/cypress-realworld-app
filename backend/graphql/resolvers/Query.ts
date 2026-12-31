import { GraphQLError } from "graphql";
import { getBankAccountsByUserId } from "../../database";

const Query = {
  listBankAccount(obj: any, args: any, ctx: any) {
    if (!ctx?.user?.id) {
      throw new GraphQLError("Unauthorized", {
        extensions: { code: "UNAUTHORIZED", http: { status: 401 } },
      });
    }
    /* istanbul ignore next */
    try {
      return getBankAccountsByUserId(ctx.user.id);
      /* istanbul ignore next */
    } catch (err: any) {
      /* istanbul ignore next */
      throw new Error(err); // eslint-disable-line preserve-caught-error
    }
  },
};

export default Query;
