import { Button, Flex, Input, useClipboard } from "@chakra-ui/react";
import APP_ICONS from "../../constants/icons";
import FormModal from "../../components/forms/FormModal";

const ShareModal = ({ clipBoardValue, disclosure }) => {
  const { hasCopied, onCopy } = useClipboard(clipBoardValue);

  return (
    <FormModal
      disclosure={disclosure}
      hideFooter={false}
      containerProps={{width : '500px'}}
      title={'Share Video'}
      footerContent={
        <Button
            bg={'#CB8C47'}
            color="#fff"
            boxShadow="none"
            _hover={{ bg: "#ae0000" }}
            onClick={disclosure?.onClose}
          >
            Close
          </Button>
      }
     >
         <Flex>
             <Input value={clipBoardValue} isReadOnly placeholder="Case URL" />
             <Button onClick={onCopy} ml={2}>
               <APP_ICONS.COPY />
             </Button>
           </Flex>
           <Flex p="0 3px" color="green">
             {hasCopied && "Copied!"}
           </Flex>

     </FormModal>
  );
};

export default ShareModal;
