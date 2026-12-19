# Table of Content

The Strapi plugin gives editors an outline for navigating the document they are editing in Content Manager.

## Language

**Table of Content**:
A navigation outline for a **Document**, built from selected **Primitive fields** and **Dynamic zones**.

**Content type**:
A Strapi model that defines the fields available on its **Documents**. Each configured content type has its own **Table of Content** layout.

**Document**:
The individual piece of content being edited in Content Manager. It supplies the field values and **Component instances** shown in its **Table of Content**.

**Primitive field**:
A **Document** field represented by its value as a single navigation item in the **Table of Content**.
_Avoid_: Scalar field

**Dynamic zone**:
A **Document** field containing an ordered sequence of **Component instances** that can belong to different **Component types**. Each instance included in the **Table of Content** has its own navigation item.

**Component type**:
A reusable Strapi definition that determines the fields shared by its **Component instances**. Within a **Dynamic zone**, the **Table of Content** can set visibility and an **Outline level** for each component type.

**Component instance**:
One occurrence of a **Component type** in a **Dynamic zone**. Two instances of the same type can have different field values and are separate navigation targets.

**Outline level**:
A hierarchy value for a **Component instance** in the **Table of Content**. It can be fixed for a **Component type** or come from a field on the instance.
_Avoid_: Indentation depth

**Separator**:
A visual divider between items or groups in the **Table of Content**.
