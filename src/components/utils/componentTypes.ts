export type InputFieldType = {
  name: string;
  label: string;
  type?: string;
};

export type FieldsListType = InputFieldType[];

interface ButtonRequiredProps {
  text: string;
}
export interface ButtonOptionalProps {
  action?: () => void;
  type?: 'button' | 'submit';
}

export interface ButtonProps extends ButtonRequiredProps, ButtonOptionalProps {}

interface ImageElementRequiredProps {
  imgSrc: string;
  imgAlt: string;
}
export interface ImageElementOptionalProps {
  width?: number;
  height?: number;
  avatar?: boolean;
}

export interface ImageElementProps extends ImageElementRequiredProps, ImageElementOptionalProps {}

export interface LinkElementProps {
  href: string;
  children: React.ReactNode;
  textColor?: string;
}

export interface TagProps {
  tagText: string;
  tagColor: string;
}

interface CardRequiredProps {
  text: string;
}

export interface CardOptionalProps {
  imgSrc?: string;
  imgAlt?: string;
  status?: string;
  tagText?: string;
  tagColor?: string;
  avatar?: boolean;
}

export interface CardProps extends CardRequiredProps, CardOptionalProps {}

interface PageProps {
  href: string;
  name: string;
}

export interface NavbarLinksProps {
  pages: PageProps[];
}

interface PageInfoRequiredProps {
  pageName: string;
  pageDescription: string;
}

export interface PageInfoOptionalProps {
  extraText?: string;
}

export interface PageInfoProps extends PageInfoRequiredProps, PageInfoOptionalProps {}

interface UserNameButtonRequiredProps {
  action: () => void;
  buttonText: string;
}

export interface UserNameButtonOptionalProps {
  userName?: string;
  text?: string;
}

export interface UserNameButtonProps
  extends UserNameButtonRequiredProps,
    UserNameButtonOptionalProps {}

export interface CatProps {
  id: string;
  url: string;
}

export interface CardMakerProps {
  cardsList: Array<CatProps | CardProps>;
}
