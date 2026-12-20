import { useLang } from "@/context/LangContext";

export function useT() {
  const { t } = useLang();
  return t;
}
