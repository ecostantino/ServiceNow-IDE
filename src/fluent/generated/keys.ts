import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    cs0: {
                        table: 'sys_script_client'
                        id: '735073d0bec94b6da6e86c903ad57ece'
                    }
                    src_server_script_js: {
                        table: 'sys_module'
                        id: 'fbceb5961abb43a3ad2195e57b9c3ced'
                    }
                    br0: {
                        table: 'sys_script'
                        id: 'fc7211f8c3444c58a1819232547b9258'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '5440caf8807446f9b8d6670aa416dd69'
                    }
                }
            }
        }
    }
}
