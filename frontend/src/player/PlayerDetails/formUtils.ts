import * as t from 'io-ts';

const FormSchema = t.type({
  realName: t.string,
  playerName: t.string,
  asset: t.string,
  id: t.string,
});

type FormSchema = t.TypeOf<typeof FormSchema>;

export const isFormDataValid = (data: unknown): boolean => {
  const result = FormSchema.decode(data);
  return result._tag === 'Right';
};
