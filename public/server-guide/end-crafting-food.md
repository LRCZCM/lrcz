# 食物与厨具配方

本册收录熔炉、烟熏炉、营火能做的熟食，以及工作台合成的乐事食物、刀与砧板（设备本身）。砧板切制是末地的专用设备用法，见[末地乐事饮食](end-delight.md)；本册只列它在工作台怎么做出来。

## 熔炉、烟熏炉与营火（同一种原料列在一起）

时间按配置的 tick 计（20 tick＝1 秒）；没有写时间的按该设备原版默认：熔炉 200、烟熏炉 100、营火 600。经验只列配置明确写了的。

| 原料            | 可用的炉子                                                                              | 产出              |
| --------------- | --------------------------------------------------------------------------------------- | ----------------- |
| 生紫颂菇 ×1     | 营火（600 tick）、烟熏炉（100 tick）                                                    | 熟紫颂菇 ×1       |
| 末地百合叶 ×1   | 熔炉（200 tick）                                                                        | 干末地百合叶 ×1   |
| 波鲁克斯菇 ×1   | 烟熏炉（100 tick），经验 0.0、营火（600 tick），经验 0.0                                | 熟波鲁克斯菇 ×1   |
| 末地鱼片 ×1     | 熔炉（200 tick）、烟熏炉（100 tick）、营火（600 tick）                                  | 熟末地鱼片 ×1     |
| 金橙多孔菌 ×1   | 熔炉（200 tick）、烟熏炉（100 tick）                                                    | 熟多孔菌 ×1       |
| 紫多孔菌 ×1     | 熔炉（200 tick）、烟熏炉（100 tick）                                                    | 熟多孔菌 ×1       |
| 小型水母菇 ×1   | 熔炉（200 tick）、烟熏炉（100 tick）、营火（600 tick）                                  | 熟小型水母菇 ×1   |
| 霓虹仙人掌片 ×1 | 熔炉（200 tick）、烟熏炉（100 tick）、营火（600 tick）                                  | 熟霓虹仙人掌片 ×1 |
| 末地鱼 ×1       | 熔炉（200 tick），经验 0.35、烟熏炉（100 tick），经验 0.35、营火（600 tick），经验 0.35 | 熟末地鱼 ×1       |

注意不是每样都能三炉全走：波鲁克斯菇没有熔炉配方，两种多孔菌没有营火配方，干末地百合叶只能熔炉。紫多孔菌与金橙多孔菌烤出的都是「熟多孔菌」。

## 砧板与刀（设备本身和工具）

砧板摆法是左边竖列 2 根木棍、右边两列共 4 块任意木板（原版木板标签，末地木板也在内）。刀都是「刀头在上、木棍在下」竖排两格，一次 1 把。发光苞米棒槌是斜放的两格（发光苞米杆在右上、木棍在左下），是武器不是刀；刀与棒槌的耐久和切法见[末地乐事饮食](end-delight.md)。

### 砧板

```recipe
end/delight_cutting_board
```

### 琥珀刀

```recipe
end/delight_amber_knife
```

### 塔拉金属刀

```recipe
end/delight_thallasium_knife
```

### 终结金属刀

```recipe
end/delight_terminite_knife
```

### 艾瑟金属刀

```recipe
end/delight_aeternium_knife
```

### 发光苞米棒槌

```recipe
end/delight_lumecorn_cudgel
```

## 工作台食物

浆果冰棍与芝士派两种浆果共用同一摆法，换浆果种类即可，浆果必须同种、不能混格：

### 花莓浆果冰棍

```recipe
end/delight_blossom_berry_popsicle
```

### 黯影浆果冰棍

```recipe
end/delight_shadow_berry_popsicle
```

### 花莓浆果芝士派

```recipe
end/delight_blossom_berry_cheesecake
```

### 黯影浆果芝士派

```recipe
end/delight_shadow_berry_cheesecake
```

洞窟南瓜派每格浆果在花莓浆果与黯影浆果之间任选一种，卡片以花莓浆果为例：

### 洞窟南瓜派

```recipe
end/cave_pumpkin_pie
```

无序合成（工作台任意位置）：

### 末地鱼卷

```recipe
end/delight_end_fish_roll
```

### 末地鱼三明治

```recipe
end/delight_end_fish_sandwich
```

### 末地鱼卷饼

```recipe
end/delight_end_fish_wrap
```

### 明胶酱

```recipe
end/delight_gelatine_sauce
```

### 苹果果冻

```recipe
end/delight_apple_jelly
```

### 西瓜果冻

```recipe
end/delight_melon_jelly
```

### 发光浆果冻

```recipe
end/delight_glow_berry_jelly
```

### 牛奶果冻

```recipe
end/delight_milk_jelly
```

### 花莓浆果汁

```recipe
end/delight_blossom_berry_juice
```

### 黯影浆果汁

```recipe
end/delight_shadow_berry_juice
```

### 花莓浆果箱

```recipe
end/delight_blossom_berry_crate
```

### 黯影浆果箱

```recipe
end/delight_shadow_berry_crate
```

### 发光苞米杆箱

```recipe
end/delight_lumecorn_rod_crate
```

果汁、果冻与明胶酱用到的空玻璃瓶、碗在食用后返还。浆果箱、发光苞米杆箱是 9 个原料无序合成的储物箱（见[乐事章](end-delight.md)的家具用法）。
