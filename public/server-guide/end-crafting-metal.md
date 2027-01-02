# 金属、模板与装备

本册收录金属方块/锭/粒互转、金属建材、灯具、铁砧（设备本身）、锻造模板的制作与复制，以及用锻造台把工具头做成成品的配方（锻造台升级）与工作台盔甲。铁砧上锻板、锻工具头、合金等自定义锻造见[分级锻造与锻锤](end-forge.md)，本册不重复。

## 金属方块、锭与粒

### 塔拉金属方块

```recipe
end/thallasium_block
```

### 塔拉金属锭（方块拆分）

```recipe
end/thallasium_ingot
```

### 塔拉金属粒

```recipe
end/thallasium_nugget
```

### 塔拉金属锭（粒合成）

```recipe
end/thallasium_ingot_from_nuggets
```

### 终结金属方块

```recipe
end/terminite_block
```

### 终结金属锭（方块拆分）

```recipe
end/terminite_ingot
```

### 终结金属粒

```recipe
end/terminite_nugget
```

### 终结金属锭（粒合成）

```recipe
end/terminite_ingot_from_nuggets
```

### 艾瑟金属方块

```recipe
end/aeternium_block
```

### 艾瑟金属锭（方块拆分）

```recipe
end/aeternium_ingot
```

艾瑟金属只有方块与锭互转，没有粒的配方。塔拉与终结两种金属都有粒，粒与锭互转各 9 比 1。

## 金属瓷砖、栏杆、锁链和门

瓷砖还可以用切石机单个加工（1 个金属方块切 1 个瓷砖），耗材与工作台相同。锁链摆法是竖排三格：粒、锭、粒。金属门与木门同形（门竖两列 6 个、活板门两行 6 个），但材料是金属方块（门要 6 个方块，比木门贵得多）；金属没有栅栏门配方。

### 塔拉金属瓷砖

```recipe
end/thallasium_tile
```

### 塔拉金属栏杆

```recipe
end/thallasium_bars
```

### 塔拉金属锁链

```recipe
end/thallasium_chain
```

### 塔拉金属门

```recipe
end/thallasium_door
```

### 塔拉金属活板门

```recipe
end/thallasium_trapdoor
```

### 终结金属瓷砖

```recipe
end/terminite_tile
```

### 终结金属栏杆

```recipe
end/terminite_bars
```

### 终结金属锁链

```recipe
end/terminite_chain
```

### 终结金属门

```recipe
end/terminite_door
```

### 终结金属活板门

```recipe
end/terminite_trapdoor
```

## 塔拉金属锭的熔炼

塔拉金属是这三类金属里唯一能在熔炉直接烧锭的：

- **塔拉金属锭 ×1**（熔炉，200 tick（10 秒），经验 0.0）：塔拉金属矿石 ×1。
- **塔拉金属锭 ×1**（高炉，100 tick（5 秒），经验 0.0）：塔拉金属矿石 ×1。
- **塔拉金属锭 ×1**（熔炉，200 tick（10 秒），经验 0.0）：生塔拉金属 ×1。
- **塔拉金属锭 ×1**（高炉，100 tick（5 秒），经验 0.0）：生塔拉金属 ×1。

矿石与生塔拉金属都能进熔炉或高炉，产物相同。终结金属锭与艾瑟金属锭没有熔炉配方，要按[分级锻造](end-forge.md)在铁砧上合金。

## 灯泡灯笼与吊灯

灯泡灯笼竖排三格：锁链、同种金属锭、发光灯泡：

### 铁灯泡灯笼

```recipe
end/iron_bulb_lantern
```

### 塔拉金属灯泡灯笼

```recipe
end/thallasium_bulb_lantern
```

### 终结金属灯泡灯笼

```recipe
end/terminite_bulb_lantern
```

吊灯摆法是发光苞米杆在上排两侧，金属锭在上排中间和下排中间：

### 金吊灯

```recipe
end/gold_chandelier
```

### 铁吊灯

```recipe
end/iron_chandelier
```

### 塔拉金属吊灯

```recipe
end/thallasium_chandelier
```

### 终结金属吊灯

```recipe
end/terminite_chandelier
```

## 铁砧（设备本身的工作台制作）

三级铁砧都是工作台摆法：顶行 3 个整块或瓷砖，中间 1 个锭，底行 3 个锭。等级不够时锻锤打不动对应配方，等级与用法见[分级锻造](end-forge.md)。塔拉与终结铁砧的顶行每格可用整块或瓷砖任选，卡片以整块为例；艾瑟铁砧只能用艾瑟金属方块（本包没有艾瑟瓷砖）。原版铁砧仍是等级 1，不在此列。

### 塔拉金属铁砧

```recipe
end/thallasium_anvil
```

### 终结金属铁砧

```recipe
end/terminite_anvil
```

### 艾瑟金属铁砧

```recipe
end/aeternium_anvil
```

## 工作台锻造锤与盔甲

三把工作台锤各用 4 个金锭、铁锭或钻石，另加 2 根木棍，摆法相同：

### 铁锻造锤

```recipe
end/iron_hammer
```

### 金质锻造锤

```recipe
end/golden_hammer
```

### 钻石锻造锤

```recipe
end/diamond_hammer
```

下界合金锻造锤与三种末地金属锤不是工作台配方，见下面的锻造台升级。盔甲用锻造板在工作台摆原版盔甲形状（锻造板由铁砧锻出，见[分级锻造](end-forge.md)）：

### 塔拉金属头盔

```recipe
end/thallasium_helmet
```

### 塔拉金属胸甲

```recipe
end/thallasium_chestplate
```

### 塔拉金属护腿

```recipe
end/thallasium_leggings
```

### 塔拉金属靴子

```recipe
end/thallasium_boots
```

### 终结金属头盔

```recipe
end/terminite_helmet
```

### 终结金属胸甲

```recipe
end/terminite_chestplate
```

### 终结金属护腿

```recipe
end/terminite_leggings
```

### 终结金属靴子

```recipe
end/terminite_boots
```

## 皮革条与皮革包覆木棍

### 皮革条

```recipe
end/leather_stripe
```

### 皮革包覆木棍

```recipe
end/leather_wrapped_stick
```

### 皮革（皮革条合成）

```recipe
end/stripes_to_leather
```

皮革包覆木棍是艾瑟金属工具的柄；三条皮革条横排放回去得 1 张皮革，来回倒没有增益。

## 锻造模板：首次制作

八种锻造模板在游戏里都叫「锻造模板」，靠提示里的适用对象区分（见「锻造台升级」一节的模板说明）。首次制作的六种共用同一摆法：上排中间放纸、正中间放中心材料，其余 7 格放边框材料，一次 1 个：

### 锻造模板（柄附件）

```recipe
end/handle_attachment_smithing_template
```

### 锻造模板（皮革柄附件）

```recipe
end/leather_handle_attachment_smithing_template
```

### 锻造模板（工具组装）

```recipe
end/tool_assembly_smithing_template
```

### 锻造模板（塔拉升级）

```recipe
end/thallasium_upgrade_smithing_template
```

### 锻造模板（终结升级）

```recipe
end/terminite_upgrade_smithing_template
```

### 锻造模板（艾瑟升级）

```recipe
end/aeternium_upgrade_smithing_template
```

## 锻造模板：复制

有了任意一个模板，就能用同一摆法复制：把上排中间的纸换成同种模板本身，得 2 个。八种模板的复制配方如下（前六种与首次制作共用边框和中心材料，只有前两种模板没有首次制作配方）：

### 锻造模板（塔拉升级）复制

```recipe
end/copy_thallasium_upgrade
```

### 锻造模板（终结升级）复制

```recipe
end/copy_terminite_upgrade
```

### 锻造模板（艾瑟升级）复制

```recipe
end/copy_aeternium_upgrade
```

### 锻造模板（下界合金升级）复制

```recipe
end/netherite_upgrade_smithing_template
```

### 锻造模板（盔甲板升级）复制

```recipe
end/plate_upgrade_smithing_template
```

### 锻造模板（柄附件）复制

```recipe
end/copy_handle_attachment
```

### 锻造模板（皮革柄附件）复制

```recipe
end/copy_leather_handle_attachment
```

### 锻造模板（工具组装）复制

```recipe
end/copy_tool_assembly
```

⚠ **两个模板没有首次制作配方**：下界合金升级（下界合金锻造锤用）与盔甲板升级（艾瑟金属盔甲用）只有上表的复制配方，复制需要先有一个成品。生存里若没有从其他途径拿到第一个对应的模板，下面两条锻造台路线暂时做不了：下界合金锻造锤、艾瑟金属四件盔甲升级。本册其余模板都能按首次制作配方从零做起。

## 锻造台升级：工具、剑、盔甲与鞘翅

锻造台三格从左到右放：模板、底座、附加材料。「底座」是被升级的物品（工具头或盔甲件），工具头和剑刃由铁砧锻出，见[分级锻造](end-forge.md)。全部 27 条锻造台升级配方如下：

### 塔拉金属镐

```recipe
end/thallasium_pickaxe
```

### 塔拉金属斧

```recipe
end/thallasium_axe
```

### 塔拉金属锹

```recipe
end/thallasium_shovel
```

### 塔拉金属锄

```recipe
end/thallasium_hoe
```

### 塔拉金属锤

```recipe
end/thallasium_hammer
```

### 塔拉金属剑柄

```recipe
end/thallasium_sword_handle
```

### 塔拉金属剑

```recipe
end/thallasium_sword
```

### 终结金属镐

```recipe
end/terminite_pickaxe
```

### 终结金属斧

```recipe
end/terminite_axe
```

### 终结金属锹

```recipe
end/terminite_shovel
```

### 终结金属锄

```recipe
end/terminite_hoe
```

### 终结金属锻造锤

```recipe
end/terminite_hammer
```

### 终结金属剑柄

```recipe
end/terminite_sword_handle
```

### 终结金属剑

```recipe
end/terminite_sword
```

### 艾瑟金属镐

```recipe
end/aeternium_pickaxe
```

### 艾瑟金属斧

```recipe
end/aeternium_axe
```

### 艾瑟金属锹

```recipe
end/aeternium_shovel
```

### 艾瑟金属锄

```recipe
end/aeternium_hoe
```

### 艾瑟金属锻造锤

```recipe
end/aeternium_hammer
```

### 艾瑟金属剑柄

```recipe
end/aeternium_sword_handle
```

### 艾瑟金属剑

```recipe
end/aeternium_sword
```

### 艾瑟金属头盔

```recipe
end/aeternium_helmet
```

### 艾瑟金属胸甲

```recipe
end/aeternium_chestplate
```

### 艾瑟金属护腿

```recipe
end/aeternium_leggings
```

### 艾瑟金属靴子

```recipe
end/aeternium_boots
```

### 下界合金锻造锤

```recipe
end/netherite_hammer
```

### 覆甲鞘翅

```recipe
end/elytra_armored
```

剑的链是两步：先用升级模板把木棍（终结、塔拉）或皮革包覆木棍（艾瑟）做成剑柄，再用工具组装模板拼剑刃与剑柄。艾瑟金属工具统一用皮革包覆木棍和皮革柄附件模板，塔拉与终结工具用普通木棍和柄附件模板。标 ⚠ 的两个模板见上节说明。
