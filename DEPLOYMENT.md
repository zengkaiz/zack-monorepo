# 包部署文档

本文档说明如何将 `@zack/hooks`、`@zack/libs` 和 `@zack/ui` 三个包部署到私有 npm 仓库。

## 前置条件

1. **私有仓库地址已配置**

   - 私有仓库地址：`http://47.93.181.79:4873`
   - 已配置在项目根目录的 `.npmrc` 文件中

2. **环境要求**

   - Node.js（建议 v16+）
   - pnpm（已配置为 lerna 的 npmClient）
   - 已安装项目依赖

3. **私有仓库访问权限**
   - 确保已获得私有仓库的访问权限
   - 准备好用户名和密码用于登录认证

## 部署步骤

### 1. 安装依赖

在项目根目录执行：

```bash
pnpm install
```

### 2. 构建所有包

在发布前，需要先构建所有包：

```bash
# 构建 @zack/libs（基础库，需要先构建）
cd packages/zack-libs
pnpm run build:prod
cd ../..

# 构建 @zack/hooks（依赖 @zack/libs）
cd packages/zack-hooks
pnpm run build:prod
cd ../..

# 构建 @zack/ui
cd packages/zack-ui
pnpm run build:prod
cd ../..
```

或者使用 lerna 批量执行构建命令：

```bash
# 使用 lerna 在根目录执行所有包的构建命令
lerna run build:prod --scope @zack/libs
lerna run build:prod --scope @zack/hooks
lerna run build:prod --scope @zack/ui
```

### 3. 登录到私有仓库（必需）

在发布前，需要先登录到私有 npm 仓库进行身份验证：

```bash
npm adduser --registry http://47.93.181.79:4873
```

或者使用：

```bash
npm login --registry http://47.93.181.79:4873
```

执行后会提示输入：

- **用户名**（Username）
- **密码**（Password）
- **邮箱**（Email）

登录成功后，npm 会将认证 token 保存到 `~/.npmrc` 文件中。

**验证登录状态**：

```bash
npm whoami --registry http://47.93.181.79:4873
```

如果显示用户名，说明已成功登录。

### 4. 版本管理（可选）

如果需要更新版本号，可以使用 lerna 的版本管理功能：

```bash
# 交互式选择版本更新方式
pnpm run version

# 或者手动更新各包的 package.json 中的 version 字段
```

### 5. 发布到私有仓库

#### 方式一：使用 Lerna 批量发布（推荐）

在项目根目录执行：

```bash
pnpm run pub
```

这个命令会：

- 读取所有包的 package.json
- 检查哪些包需要发布（版本号已更新但未发布）
- 批量发布到私有仓库 `http://47.93.181.79:4873`

#### 方式二：单独发布每个包

如果需要单独发布某个包：

```bash
# 发布 @zack/libs
cd packages/zack-libs
npm publish --registry http://47.93.181.79:4873

# 发布 @zack/hooks
cd packages/zack-hooks
npm publish --registry http://47.93.181.79:4873

# 发布 @zack/ui
cd packages/zack-ui
npm publish --registry 

```

**注意**：由于 `@zack/hooks` 依赖 `@zack/libs`，请确保先发布 `@zack/libs`。

### 6. 验证发布

发布成功后，可以通过以下方式验证：

```bash
# 查看私有仓库中的包
npm view @zack/libs --registry http://47.93.181.79:4873
npm view @zack/hooks --registry http://47.93.181.79:4873
npm view @zack/ui --registry http://47.93.181.79:4873
```

## 包信息

### @zack/libs

- **包名**：`@zack/libs`
- **当前版本**：`1.0.0`
- **描述**：Web3 工具库，包含钱包地址格式化、余额格式化等功能
- **构建命令**：`pnpm run build:prod`
- **依赖关系**：无内部依赖

### @zack/hooks

- **包名**：`@zack/hooks`
- **当前版本**：`1.0.0`
- **描述**：React Hooks 库
- **构建命令**：`pnpm run build:prod`
- **依赖关系**：依赖 `@zack/libs`

### @zack/ui

- **包名**：`@zack/ui`
- **当前版本**：`1.0.0`
- **描述**：基于 TypeScript 和 Tailwind CSS 的 UI 组件库
- **构建命令**：`pnpm run build:prod`
- **依赖关系**：无内部依赖

## 发布顺序

由于包之间存在依赖关系，建议按以下顺序发布：

1. **@zack/libs**（基础库，无内部依赖）
2. **@zack/hooks**（依赖 @zack/libs）
3. **@zack/ui**（独立包）

## 常见问题

### 1. 发布失败：需要认证（ENEEDAUTH）

**错误信息**：

```
npm error code ENEEDAUTH
npm error need auth This command requires you to be logged in to http://47.93.181.79:4873/
npm error need auth You need to authorize this machine using `npm adduser`
```

**解决方案**：

1. 执行登录命令：

   ```bash
   npm adduser --registry http://47.93.181.79:4873
   ```

   或

   ```bash
   npm login --registry http://47.93.181.79:4873
   ```

2. 输入正确的用户名、密码和邮箱

3. 验证登录状态：

   ```bash
   npm whoami --registry http://47.93.181.79:4873
   ```

4. 如果登录后仍然失败，检查 `~/.npmrc` 文件是否包含正确的认证 token

5. 如果使用 pnpm，可能需要配置认证：
   ```bash
   pnpm config set registry http://47.93.181.79:4873
   ```

### 2. 发布失败：无法连接到私有仓库

**解决方案**：

- 检查 `.npmrc` 文件中的 registry 配置是否正确
- 确认私有仓库服务是否正常运行
- 检查网络连接

### 3. 发布失败：包已存在

**解决方案**：

- 更新包的版本号后再发布
- 或者使用 `--force` 参数强制发布（不推荐）

### 4. 构建失败

**解决方案**：

- 确保所有依赖已正确安装：`pnpm install`
- 检查 TypeScript 配置是否正确
- 查看具体错误信息并修复

### 5. 依赖解析失败

**解决方案**：

- 确保依赖的包已先发布到私有仓库
- 检查 `.npmrc` 配置，确保私有仓库地址正确
- 在项目根目录和包目录都配置 `.npmrc`

## 自动化脚本（可选）

可以在根目录的 `package.json` 中添加自动化脚本：

```json
{
  "scripts": {
    "build:all": "lerna run build:prod --scope @zack/libs && lerna run build:prod --scope @zack/hooks && lerna run build:prod --scope @zack/ui",
    "deploy": "pnpm run build:all && pnpm run pub"
  }
}
```

然后可以使用：

```bash
pnpm run deploy
```

一键完成构建和发布。

## 注意事项

1. **版本号管理**：发布前确保版本号已更新，避免发布重复版本
2. **构建产物**：确保 `dist` 目录包含最新的构建产物
3. **依赖顺序**：注意包的依赖关系，按正确顺序发布
4. **权限验证**：如果私有仓库需要认证，确保已配置正确的认证信息
5. **测试**：发布前建议在本地测试构建产物是否正常

## 更新日志

发布新版本时，建议更新各包的 README.md 或 CHANGELOG.md 文件，记录版本变更内容。
