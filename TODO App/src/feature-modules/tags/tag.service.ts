import * as tagRepo from "./tag.repo.js";
import { Tag } from "./tag.type.js";
import { TAG_RESPONSE } from "./tag.response.js";

const registerTag = async (tag: Partial<Tag>) => {
  try {
    const result = await tagRepo.createTag(tag);
   
    return result;
  } catch (err) {
    console.log(err);
    throw err;
  }
};

const getTags = async (id: string) => {
  try {
    const result = await tagRepo.getAllTags(id);
    if (!result) {
      throw TAG_RESPONSE.TAG_NOT_FOUND;
    }
    return result;
  } catch (err) {
    throw err;
  }
};

export default {
  getTags,
  registerTag
}
